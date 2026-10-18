import sys
sys.stdout.reconfigure(encoding='utf-8')
with open('index.html','r',encoding='utf-8') as f:
    t=f.read()

# 找 renderSheHuiGuanXi 函数
idx=t.find('function renderSheHuiGuanXi')

# 1. 在 for 循环前插入动态颜色计算
for_idx = t.find('for(var i=0;i<rels.length;i++){', idx)

# 插入五行颜色计算代码（在 var pos={}; 之后，for 循环之前）
color_calc = """  // 日主五行色
  var DM_WX=(GW[BZ_RI_GAN]||'').charAt(0);
  var WX_COLOR_MAP={'\u6728':'#e53935','\u706b':'#fb8c00','\u571f':'#fdd835','\u91d1':'#1e88e5','\u6c34':'#00897b'};
  var DM_COLOR=WX_COLOR_MAP[DM_WX]||'#7e57c2';
  // \u5341\u795e\u2192\u4e94\u884c\uff08\u4ee5\u65e5\u4e3b\u4e94\u884c\u4e3a\u57fa\u51c6\uff09
  var TEN_WX={'\u6bd4\u80a9':'\u540c','\u52ab\u8d22':'\u540c','\u98df\u795e':'\u751f','\u4f24\u5b98':'\u751f','\u504f\u8d22':'\u6211\u514b','\u6b63\u8d22':'\u6211\u514b','\u4e03\u6740':'\u514b\u6211','\u6b63\u5b98':'\u514b\u6211','\u504f\u5370':'\u751f\u6211','\u6b63\u5370':'\u751f\u6211'};
  var WX_CYCLE={'\u6728':{'\u540c':'\u6728','\u751f':'\u706b','\u6211\u514b':'\u571f','\u514b\u6211':'\u91d1','\u751f\u6211':'\u6c34'},
                '\u706b':{'\u540c':'\u706b','\u751f':'\u571f','\u6211\u514b':'\u91d1','\u514b\u6211':'\u6c34','\u751f\u6211':'\u6728'},
                '\u571f':{'\u540c':'\u571f','\u751f':'\u91d1','\u6211\u514b':'\u6c34','\u514b\u6211':'\u6728','\u751f\u6211':'\u706b'},
                '\u91d1':{'\u540c':'\u91d1','\u751f':'\u6c34','\u6211\u514b':'\u6728','\u514b\u6211':'\u706b','\u751f\u6211':'\u571f'},
                '\u6c34':{'\u540c':'\u6c34','\u751f':'\u6728','\u6211\u514b':'\u706b','\u514b\u6211':'\u571f','\u751f\u6211':'\u91d1'}};
"""

# 在 for 循环前插入
t = t[:for_idx] + color_calc + t[for_idx:]

# 重新找 pos 赋值（因为插入了内容，位置变了）
idx=t.find('function renderSheHuiGuanXi')
pos_idx = t.find('pos[rels[i].id]', idx)

# 2. 修改 pos 赋值，使用动态颜色
old_pos = "pos[rels[i].id]={ang:ang, color:rels[i].color, ten:rels[i].ten, soc:rels[i].soc,"
new_pos = "var twx=TEN_WX[rels[i].id]; var wx=twx?((WX_CYCLE[DM_WX]||{})[twx]||DM_WX):DM_WX; var nodeColor=WX_COLOR_MAP[wx]||DM_COLOR;\n    pos[rels[i].id]={ang:ang, color:nodeColor, ten:rels[i].ten, soc:rels[i].soc,"

t = t.replace(old_pos, new_pos, 1)

# 3. 修改日主圈颜色
old_dm = 'fill="#2e7d32" stroke="#1b5e20"'
new_dm = 'fill="\'+DM_COLOR+\'" stroke="\'+DM_COLOR+\'"'

t = t.replace(old_dm, new_dm, 1)

# 4. 删除 rels 数组中的固定 color 属性
rels_idx = t.find('var rels=[', idx)
rels_end = t.find('];', rels_idx) + 2
rels_str = t[rels_idx:rels_end]

# 删除每个条目中的 color 属性
import re
new_rels = re.sub(r", color:'#[0-9a-fA-F]{6}'", "", rels_str)

t = t[:rels_idx] + new_rels + t[rels_end:]

# 写回文件
with open('index.html','w',encoding='utf-8',newline='\n') as f:
    f.write(t)

print('完成！')
print('修改点:')
print('1. 在 for 循环前插入动态五行颜色计算')
print('2. pos 赋值使用动态计算的 nodeColor')
print('3. 日主圈颜色跟随 DM_COLOR')
print('4. 删除 rels 数组中的固定 color')
