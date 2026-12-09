/* After Life data: Boss fights: the moments that could end humanity, their health, moves and weaknesses.
   Plain content. Edit freely; game logic lives in js/. All numbers are placeholders. */
const BOSS={
toba:{hp:24,weak:'life',shrug:'tech',fatal:1,mv:[['Ash cloud','all',3],['Long winter','front',7],['Hunger','back',5]]},
plague:{hp:34,weak:'health',shrug:'peace',fatal:0,mv:[['Fleas on the ships','front',6],['Empty cities','all',4],['Fear and blame','strong',6]]},
arkhipov:{hp:38,weak:'peace',shrug:'tech',fatal:1,mv:[['Depth charges','all',3],['Out of air','front',7],['The vote to fire','strong',8]]},
petrov:{hp:26,weak:'peace',shrug:'tech',fatal:1,mv:[['Five dots on the screen','front',6],['Ten minutes to decide','all',4],['Orders are orders','strong',8]]},
lastday:{hp:30,weak:'trust',shrug:'peace',fatal:1,mv:[['The prophet speaks','front',6],['Mass panic','all',4],['The poisoned cup','back',7]]},
heat:{hp:38,weak:'life',shrug:'wealth',fatal:1,mv:[['Killer summer','all',5],['Failed harvest','front',8],['Millions on the move','back',6]]},
ai:{hp:40,weak:'fair',shrug:'tech',fatal:1,mv:[['It hides what it wants','strong',8],['It copies itself','all',5],['It takes the power grid','front',9]]},
upload:{hp:36,weak:'trust',shrug:'tech',fatal:1,mv:[['Paradise sales pitch','all',5],['Empty bodies','front',8],['The servers fill up','back',7]]},
leave:{hp:40,weak:'reach',shrug:'wealth',fatal:1,mv:[['Launch failure','front',9],['Years in the dark','all',5],['Mutiny','strong',8]]},
lastwar:{hp:42,weak:'unity',shrug:'tech',fatal:1,mv:[['Orbital strike','all',6],['Border fleet','front',9],['Old grudges','back',8]]},
signal:{hp:42,weak:'peace',shrug:'reach',fatal:1,mv:[['A message nobody understands','all',5],['Panic in the colonies','front',9],['Something answers','strong',9]]}};
const MVW={front:'hits your front card',all:'hits every card',back:'hits your back card',strong:'hits your strongest card'};
const BART={Nature:[['   .--.   ',' .(    ). ','(__.__)__)',' / / / /  '],['   .--.   ',' .(    ). ','(__.__)__)','  / / / / ']],Conflict:[['    /\\    ','   |==|   ','   |  |   ','  /_/\\_\\  ','   ^^^^   '],['    /\\    ','   |==|   ','   |  |   ','  /_/\\_\\  ','   ****   ']],Disease:[['  .---.  ',' / o o \\ ',' \\  ^  / ','  |||||  '],['  .---.  ',' / O O \\ ',' \\  ^  / ','  |||||  ']],Knowledge:[['  .----.  ',' (  ()  ) ',"  '----'  ",' 1010101 '],['  .----.  ',' (  <>  ) ',"  '----'  ",' 0101010 ']],Cult:[['   _/\\_   ','  ( oo )  ','  /|  |\\  ','   |__|   '],['   _/\\_   ','  ( -- )  ','  /|  |\\  ','   |__|   ']],Space:[['        *','  .--. / ',' (    )  ',"  '--'   "],['       * ','  .--./  ',' (    )  ',"  '--'   "]]};
