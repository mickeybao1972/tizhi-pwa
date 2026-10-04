import sys
sys.stdout.reconfigure(encoding='utf-8')
with open('index.html','r',encoding='utf-8') as f:
    t=f.read()

# 找 renderSheHuiGuanXi 函数
idx=t.find('function renderSheHuiGuanXi')

# 1. 删除 rels 数组中的固定 color 属性
rels_idx = t.find('var rels=[', idx)
rels_end = t.find('];', rels_idx)
rels_str = t[rels_idx:rels_end+2]

# 删除每个条目中的 color 属性
import re
new_rels = re.sub(r", color:'#[0-9a-fA-F]{6}'", "", rels_str)

# 2. 在 pos 赋值处添加动态颜色计算
# 找到 pos[rels[i].id] 赋值
pos_idx = t.find('pos[rels[i].id]', idx)
# 找到这行的末尾
pos_line_end = t.find('};', pos_idx) + 2

# 在 pos 赋值前添加五行颜色映射
wx_color_map = """
  // 日主五行色
  var DM_WX=(GW[BZ_RI_GAN]||'').charAt(0);
  var WX_COLOR_MAP={'木':'#e53935','火':'#fb8c00','土':'#fdd835','金':'#1e88e5','水':'#00897b'};
  var DM_COLOR=WX_COLOR_MAP[DM_WX]||'#7e57c2';
  // 十神→五行（以日主五行为基准）
  var TEN_WX={'比肩':'同','劫财':'同','食神':'生','伤官':'生','偏财':'我克','正财':'我克','七杀':'克我','正官':'克我','偏印':'生我','正印':'生我'};
  var WX_CYCLE={'木':{'同':'木','生':'火','我克':'土','克我':'金','生我':'水'},
                '火':{'同':'火','生':'土','我克':'金','克我':'水','生我':'木'},
                '土':{'同':'土','生':'金','我克':'水','克我':'木','生我':'火'},
                '金':{'同':'金','生':'水','我克':'木','克我':'火','生我':'土'},
                '水':{'同':'水','生':'木','我克':'火','克我':'土','生我':'金'}};
"""

# 3. 修改 pos 赋值，添加 color 属性
old_pos = "pos[rels[i].id]={ang:ang, color:rels[i].color, ten:rels[i].ten, soc:rels[i].soc,"
new_pos = "var twx=TEN_WX[rels[i].id]; var wx=twx?((WX_CYCLE[DM_WX]||{})[twx]||DM_WX):DM_WX; var nodeColor=WX_COLOR_MAP[wx]||DM_COLOR;\n    pos[rels[i].id]={ang:ang, color:nodeColor, ten:rels[i].ten, soc:rels[i].soc,"

# 4. 修改日主圈颜色
old_dm = 'fill="#2e7d32"'
new_dm = 'fill="'+"'+DM_COLOR+'"+'"'

# 5. 修改日主圈 stroke 颜色
old_dm_stroke = 'stroke="#1b5e20"'
new_dm_stroke = 'stroke="'+"'+DM_COLOR+'"+'"'

# 执行替换
t = t[:rels_idx] + new_rels + t[rels_end+2:]
# 重新找 pos_idx（因为 rels 变短了）
idx=t.find('function renderSheHuiGuanXi')
pos_idx = t.find('pos[rels[i].id]', idx)
# 在 pos 赋值前插入 WX_COLOR_MAP
t = t[:pos_idx-50] + wx_color_map + t[pos_idx-50:]
# 重新找 pos_idx
idx=t.find('function renderSheHuiGuanXi')
pos_idx = t.find('pos[rels[i].id]', idx)
# 替换 pos 赋值
t = t.replace(old_pos, new_pos, 1)
# 替换日主圈颜色
t = t.replace(old_dm, new_dm, 1)
# 替换日主圈 stroke
t = t.replace(old_dm_stroke, new_dm_stroke, 1)

# 写回文件
with open('index.html','w',encoding='utf-8',newline='\n') as f:
    f.write(t)

print('完成！')
print('修改点:')
print('1. 删除 rels 数组中的固定 color')
print('2. 添加动态五行颜色计算')
print('3. 日主圈颜色跟随 DM_COLOR')
print('4. 十神圈颜色根据日主五行动态计算')
