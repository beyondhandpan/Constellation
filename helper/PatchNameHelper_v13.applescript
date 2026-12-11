-- BEYOND HANDPAN: Patch Name Helper v13 (runs inside Script Editor) - LIGHT VERSION + SET NUMBER
-- Checks ONE row per pass (the one that was selected last time) and only
-- searches the list when the selection moves. Click Run; Stop (square) to quit.

set iPadIP to "iPad.local"
set oscPort to "9000"
set concertText to "CONSTELLATION"
set bridgeHost to "localhost"
set bridgePort to "9001"
set lastBank to ""
set maxChars to 14
set lastIdx to 0
set lastMsg to ""
set lastCards to ""
set ticks to 0
set forceRescan to false

repeat
	set haveOutline to false
	try
		tell application "System Events"
			tell process "MainStage"
				set w to first window whose name contains concertText
				set o to outline 1 of scroll area 1 of splitter group 1 of splitter group 1 of w
			end tell
		end tell
		set haveOutline to true
	end try
	
	if haveOutline then
		-- 1. is the row we remembered still the selected one?
		set stillSel to false
		if lastIdx > 0 then
			try
				tell application "System Events"
					tell process "MainStage"
						if (selected of row lastIdx of o) is true then set stillSel to true
					end tell
				end tell
			end try
		end if
		
		if stillSel and not forceRescan then
			-- nothing changed: every ~15 seconds repeat the last messages (no searching)
			set ticks to ticks + 1
			if ticks ≥ 10 then
				set ticks to 0
				-- v13: do not only repeat the stored messages. Read the list again on
				-- the next pass, so a read taken in the middle of a set change corrects itself.
				set forceRescan to true
				if lastMsg is not "" then my sendOSC("/patchname", lastMsg, iPadIP, oscPort)
				if lastCards is not "" then my sendOSC("/cards", lastCards, iPadIP, oscPort)
				if lastBank is not "" then my sendOSC("/bank", lastBank, bridgeHost, bridgePort)
			end if
		else
			-- 2. the selection moved: look at the neighbours first, then the whole list
			set selIdx to 0
			set cands to {lastIdx, lastIdx + 1, lastIdx - 1, lastIdx + 2, lastIdx - 2, lastIdx + 3, lastIdx - 3}
			repeat with cd in cands
				set cdi to contents of cd
				if cdi ≥ 1 then
					try
						tell application "System Events"
							tell process "MainStage"
								if (selected of row cdi of o) is true then set selIdx to cdi
							end tell
						end tell
					end try
				end if
				if selIdx > 0 then exit repeat
			end repeat
			set cnt to 0
			try
				tell application "System Events"
					tell process "MainStage"
						set cnt to count of rows of o
					end tell
				end tell
			end try
			if selIdx is 0 and cnt > 0 then
				try
					tell application "System Events"
						tell process "MainStage"
							repeat with i from 1 to cnt
								if (selected of row i of o) is true then
									set selIdx to i
									exit repeat
								end if
							end repeat
						end tell
					end tell
				end try
			end if
			
			if selIdx > 0 then
				set lastIdx to selIdx
				-- v13: after a selection change, read the list once more in about 3 seconds
				if forceRescan then
					set ticks to 0
				else
					set ticks to 7
				end if
				set forceRescan to false
				set nm to ""
				set selPt to ""
				set setName to ""
				set setIdx to 0
				try
					tell application "System Events"
						tell process "MainStage"
							set c to UI element 1 of row selIdx of o
							set nm to value of text field 1 of c
							try
								set selPt to (value of UI element 3 of c) as text
							end try
							if selPt is "" then
								try
									set selPt to (name of UI element 3 of c) as text
								end try
							end if
							set selIsSet to false
							try
								if (role of UI element 3 of c) is "AXDisclosureTriangle" then set selIsSet to true
							end try
							if not selIsSet then
								-- walk upwards to the set folder this patch sits in
								set j to selIdx - 1
								repeat while j ≥ 1
									set c2 to UI element 1 of row j of o
									set isSet to false
									try
										if (role of UI element 3 of c2) is "AXDisclosureTriangle" then set isSet to true
									end try
									if isSet then
										set setName to (value of text field 1 of c2)
										set setIdx to j
										exit repeat
									end if
									set j to j - 1
								end repeat
							end if
						end tell
					end tell
				end try
				if nm is not "" then
					if setName is "" then
						set lastMsg to nm
					else
						set lastMsg to setName & ": " & nm
					end if
					
					-- the cards: every patch row under the same set folder
					set lastCards to ""
					if setIdx > 0 then
						try
							tell application "System Events"
								tell process "MainStage"
									set k to setIdx + 1
									repeat while k ≤ cnt
										set c3 to UI element 1 of row k of o
										set isSet2 to false
										try
											if (role of UI element 3 of c3) is "AXDisclosureTriangle" then set isSet2 to true
										end try
										if isSet2 then exit repeat
										try
											set pn to value of text field 1 of c3
											set pt to ""
											try
												set pt to (value of UI element 3 of c3) as text
											end try
											if pt is "" then
												try
													set pt to (name of UI element 3 of c3) as text
												end try
											end if
											-- v11: the iPad has card slots 0-11 only, so send the
											-- position inside the set (P12 gives 0, P23 gives 11)
											set pcNum to my relPcOf(pt)
											if pcNum is not "" then
												set res to my classify(pn)
												set synthKind to item 1 of res
												set pn to item 2 of res
												if (count of characters of pn) > maxChars then set pn to text 1 thru maxChars of pn
												set lastCards to lastCards & pcNum & "|" & synthKind & "|" & pn & ";"
											end if
										end try
										set k to k + 1
									end repeat
								end tell
							end tell
						end try
					end if
					my sendOSC("/patchname", lastMsg, iPadIP, oscPort)
					if lastCards is not "" then my sendOSC("/cards", lastCards, iPadIP, oscPort)
					set bk to my bankOf(selPt)
					if bk is not "" then
						set lastBank to bk
						my sendOSC("/bank", lastBank, bridgeHost, bridgePort)
					end if
				end if
			end if
		end if
	end if
	delay 1
end repeat

on sendOSC(addr, txt, hostName, portNum)
	try
		set perlCode to "use IO::Socket::INET; sub p{my $x=shift;$x.=chr(0);$x.=chr(0) while length($x)%4;$x} my $m=p($ARGV[3]).p(q{,s}).p($ARGV[0]); IO::Socket::INET->new(PeerAddr=>$ARGV[1],PeerPort=>$ARGV[2],Proto=>q{udp})->send($m);"
		do shell script "/usr/bin/perl -e " & quoted form of perlCode & " " & quoted form of txt & " " & quoted form of hostName & " " & portNum & " " & quoted form of addr
	end try
end sendOSC

on classify(pn)
	set synthKind to "?"
	set cleanName to pn
	try
		set savedDelims to AppleScript's text item delimiters
		set AppleScript's text item delimiters to "-"
		set parts to text items of pn
		set AppleScript's text item delimiters to savedDelims
		if (count of parts) > 1 then
			set rawSuffix to item -1 of parts
			set sfx to rawSuffix
			repeat while sfx starts with " "
				if (count of characters of sfx) is 1 then
					set sfx to ""
				else
					set sfx to text 2 thru -1 of sfx
				end if
			end repeat
			if sfx is "P" then set synthKind to "P"
			if sfx is "O" then set synthKind to "O"
			if synthKind is not "?" then
				set keepLen to (count of characters of pn) - (count of characters of rawSuffix) - 1
				if keepLen > 0 then
					set cleanName to text 1 thru keepLen of pn
					repeat while cleanName ends with " "
						if (count of characters of cleanName) > 1 then
							set cleanName to text 1 thru -2 of cleanName
						else
							exit repeat
						end if
					end repeat
				else
					set synthKind to "?"
				end if
			end if
		end if
	end try
	return {synthKind, cleanName}
end classify


on pcOf(pt)
	-- accepts "P5" or "B2/P5"
	try
		set s to pt
		if s contains "/" then set s to text ((offset of "/" in s) + 1) thru -1 of s
		if s starts with "P" then return text 2 thru -1 of s
	end try
	return ""
end pcOf

on bankOf(pt)
	-- v10: reports the SET NUMBER, not a Bank Select.
	-- Program numbers are unique across the concert and each set holds 12
	-- patches, so "P37" gives 3 (set 3 = P36 to P47). Banks must be removed.
	try
		set n to (my pcOf(pt)) as integer
		return (n div 12) as text
	end try
	return ""
end bankOf


on relPcOf(pt)
	-- "P14" gives "2" (position inside its set of 12)
	try
		set n to (my pcOf(pt)) as integer
		return (n mod 12) as text
	end try
	return ""
end relPcOf
