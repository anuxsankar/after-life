/* After Life data: Boss fights: the moments that could end humanity, their health, moves and weaknesses.
   Plain content. Edit freely; game logic lives in js/. All numbers are placeholders. */
const BOSS={
toba:{hp:20,weak:'life',shrug:'tech',fatal:1,mv:[['Ash cloud','all',3],['Long winter','front',7],['Hunger','back',5]]},
plague:{hp:34,weak:'health',shrug:'peace',fatal:0,mv:[['Fleas on the ships','front',6],['Empty cities','all',4],['Fear and blame','strong',6]]},
arkhipov:{hp:34,weak:'peace',shrug:'tech',fatal:1,mv:[['Depth charges','all',3],['Out of air','front',7],['The vote to fire','strong',8]]},
petrov:{hp:14,weak:'peace',shrug:'tech',fatal:0,mini:1,loss:{peace:-1,trust:-1},mv:[['Five dots on the screen','front',5],['Ten minutes to decide','all',3],['Orders are orders','strong',6]]},
/* mini-bosses (Anu, Dec 14): small fights between the big ones. 2 cards, 3 rounds, never end humanity; only cards that fall are used up. Losing costs the stats in loss. */
bronze:{hp:12,weak:'unity',shrug:'wealth',fatal:0,mini:1,mv:[['Sea raiders','front',5],['Cities burn','all',3],['Trade routes break','back',5]]},
rome:{hp:13,weak:'unity',shrug:'wealth',fatal:0,mini:1,loss:{unity:-1,wealth:-1},mv:[['Armies at the gates','front',5],['Coins lose their worth','all',3],['Rival emperors','strong',6]]},
flu1918:{hp:14,weak:'health',shrug:'wealth',fatal:0,mini:1,mv:[['Soldiers carry it home','front',5],['Hospitals overflow','all',3],['Newspapers stay quiet','back',6]]},
crash:{hp:14,weak:'fair',shrug:'wealth',fatal:0,mini:1,mv:[['Banks stop lending','front',5],['Jobs vanish','all',3],['Homes taken back','back',6]]},
lastday:{hp:34,weak:'trust',shrug:'peace',fatal:1,mv:[['The prophet speaks','front',6],['Mass panic','all',4],['The final order','back',7]]},
heat:{hp:38,weak:'life',shrug:'wealth',fatal:1,mv:[['Killer summer','all',5],['Failed harvest','front',8],['Millions on the move','back',6]]},
ai:{hp:40,weak:'fair',shrug:'tech',fatal:1,mv:[['It hides what it wants','strong',8],['It copies itself','all',5],['It takes the power grid','front',9]]},
upload:{hp:36,weak:'trust',shrug:'tech',fatal:1,mv:[['Paradise sales pitch','all',5],['Empty bodies','front',8],['The servers fill up','back',7]]},
leave:{hp:46,weak:'reach',shrug:'wealth',fatal:1,mv:[['Launch failure','front',9],['Years in the dark','all',5],['Mutiny','strong',8]]},};
const MVW={front:'hits your front card',all:'hits every card',back:'hits your back card',strong:'hits your strongest card'};
const BART={Nature:[['   .--.   ',' .(    ). ','(__.__)__)',' / / / /  '],['   .--.   ',' .(    ). ','(__.__)__)','  / / / / ']],Conflict:[['    /\\    ','   |==|   ','   |  |   ','  /_/\\_\\  ','   ^^^^   '],['    /\\    ','   |==|   ','   |  |   ','  /_/\\_\\  ','   ****   ']],Disease:[['  .---.  ',' / o o \\ ',' \\  ^  / ','  |||||  '],['  .---.  ',' / O O \\ ',' \\  ^  / ','  |||||  ']],Knowledge:[['  .----.  ',' (  ()  ) ',"  '----'  ",' 1010101 '],['  .----.  ',' (  <>  ) ',"  '----'  ",' 0101010 ']],Cult:[['   _/\\_   ','  ( oo )  ','  /|  |\\  ','   |__|   '],['   _/\\_   ','  ( -- )  ','  /|  |\\  ','   |__|   ']],Space:[['        *','  .--. / ',' (    )  ',"  '--'   "],['       * ','  .--./  ',' (    )  ',"  '--'   "]]};
