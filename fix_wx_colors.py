import sys
sys.stdout.reconfigure(encoding='utf-8')
with open('index.html','r',encoding='utf-8') as f:
    t=f.read()

# 找 renderSheHuiGuanXi 函数中 pos 赋值的地方
idx=t.find('function renderSheHuiGuanXi')

# 找 pos[rels[i].id] 的完整赋值
pos_idx = t.find('pos[rels[i].id]', idx)

# 找 rels 数组定义
rels_idx = t.find('var rels=[', idx)
rels_end = t.find('];', rels_idx)
rels_str = t[rels_idx:rels_end+2]

# 五行颜色映射
WX_COLORS = {
    '比肩': '#e53935',  # 木-红
    '劫财': '#e53935',  # 木-红
    '食神': '#fb8c00',  # 火-橙
    '伤官': '#fb8c00',  # 火-橙
    '偏财': '#fdd835',  # 土-黄
    '正财': '#fdd835',  # 土-黄
    '七杀': '#1e88e5',  # 金-蓝
    '正官': '#1e88e5',  # 金-蓝
    '偏印': '#00897b',  # 水-绿
    '正印': '#00897b',  # 水-绿
}

# 替换 rels 数组中的 color
new_rels = rels_str
for ten, color in WX_COLORS.items():
    # 找到对应十神的 color 属性并替换
    old_pattern = f"ten:'{ten}', soc:"
    if old_pattern in new_rels:
        # 找到这行的 color 并替换
        line_start = new_rels.find(f"{{id:'{ten}'")
        if line_start >= 0:
            line_end = new_rels.find('},', line_start) + 2
            line = new_rels[line_start:line_end]
            # 替换 color
            new_line = line.replace("color:'#7e57c2'", f"color:'{color}'")
            new_line = new_line.replace("color:'#5e35b1'", f"color:'{color}'")
            new_line = new_line.replace("color:'#26a69a'", f"color:'{color}'")
            new_line = new_line.replace("color:'#00897b'", f"color:'{color}'")
            new_line = new_line.replace("color:'#fb8c00'", f"color:'{color}'")
            new_line = new_line.replace("color:'#f57c00'", f"color:'{color}'")
            new_line = new_line.replace("color:'#e53935'", f"color:'{color}'")
            new_line = new_line.replace("color:'#c62828'", f"color:'{color}'")
            new_line = new_line.replace("color:'#3949ab'", f"color:'{color}'")
            new_line = new_line.replace("color:'#1e88e5'", f"color:'{color}'")
            new_rels = new_rels[:line_start] + new_line + new_rels[line_end:]

print('新 rels 数组:')
print(new_rels)
