import sys
sys.stdout.reconfigure(encoding='utf-8')
with open('index.html','r',encoding='utf-8') as f:
    t=f.read()

# 五行颜色映射：木火土金水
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

# 替换 rels 数组中的颜色
new_t = t

# 找到每个十神条目并替换颜色
for ten, color in WX_COLORS.items():
    # 在 rels 数组中查找这个十神
    pattern = f"id:'{ten}'"
    idx = new_t.find(pattern)
    if idx >= 0:
        # 找到这行的 color 属性
        color_idx = new_t.find("color:'", idx)
        if color_idx >= 0:
            # 找到 color 值的结束位置
            color_end = new_t.find("'", color_idx + 7)
            if color_end >= 0:
                old_color = new_t[color_idx:color_end+1]
                new_color = f"color:'{color}'"
                new_t = new_t[:color_idx] + new_color + new_t[color_end+1:]
                print(f"替换 {ten}: {old_color} -> {new_color}")

# 写回文件
with open('index.html','w',encoding='utf-8',newline='\n') as f:
    f.write(new_t)

print('完成！')
