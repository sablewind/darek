T-001 doing
T-001 verify: cd app && npx playwright test smoke -> 1 passed; suite: vitest 4 passed, playwright 1 passed; tsc clean
T-001 done 8049dc4
T-002 doing
T-002 verify: cd app && npx playwright test -g "AC-02\." -> 4 passed; suite: vitest 8 passed, playwright 5 passed
T-002 done 698ecca
T-003 doing
T-003 verify: cd app && npx playwright test -g "AC-03\." -> 2 passed; suite: vitest 10 passed, playwright 7 passed
T-003 done a16bf5d
T-004 doing
T-004 verify: cd app && npx playwright test -g "AC-04\." -> 2 passed; suite: vitest 13 passed, playwright 9 passed
T-004 done 2d41f85
T-005 doing
T-005 verify: cd app && npx playwright test -g "AC-05\." -> 4 passed; suite: vitest 15 passed, playwright 13 passed
T-005 done ef8a497
T-006 doing
T-006 verify: cd app && npx playwright test -g "AC-06\." -> 3 passed; suite: vitest 19 passed, playwright 16 passed
T-006 done fdbf551
T-007 doing
T-007 verify: cd app && npx playwright test -g "AC-07\." -> 5 passed; suite: vitest 19 passed, playwright 21 passed
T-007 done 75f0c27
T-008 doing
T-008 verify: cd app && npx playwright test -g "AC-08\." -> 3 passed; suite: vitest 19 passed, playwright 24 passed
T-008 done e9800a9
T-009 doing
T-009 verify: cd app && npx playwright test -g "AC-09\." -> 2 passed; suite: vitest 22 passed, playwright 26 passed
T-009 done 1a2ce65
T-010 doing
T-010 verify: cd app && npx playwright test -g "AC-01\.[1-5]" -> 5 passed; suite: vitest 22 passed, playwright 31 passed; npm run build builds both pages
T-010 done 666b758
T-010 follow-up d8cc9ab: screenshot comparison fixes; vitest 22 passed, playwright 31 passed
T-011 doing
T-011 verify: cd app && npx playwright test -g "AC-01\.6" -> 1 passed; suite: vitest 22 passed, playwright 32 passed; renamed Pages layout checked on a local static server. CI runs (APK build, gh run list) pending push
T-011 done 535c046
BUILD verify: npx playwright test -> 34 passed; npx vitest run -> 22 passed (after review fixes)
BUILD reviewed COMPLIANT
T-012 doing
T-012 verify: cd app && npx playwright test -g "AC-01\.7|AC-02\.5|AC-03\.3" -> 4 passed; suite: vitest 22 passed, playwright 39 passed
T-012 done 4c8ed51
BUILD reviewed COMPLIANT
T-013 doing
T-013 verify: cd app && npx playwright test -g "AC-02\.6" -> 5 passed; suite: vitest 22 passed, playwright 46 passed
T-013 reviewed COMPLIANT
T-013 done 22b780b
