import sys
sys.stdout.reconfigure(encoding='utf-8')
with open('index.html','r',encoding='utf-8') as f:
    t=f.read()

# 找 renderSheHuiGuanXi 函数中 rels 数组定义
idx=t.find('function renderSheHuiGuanXi')
rels_idx = t.find('var rels=[', idx)
rels_end = t.find('];', rels_idx)

# 找 pos[rels[i].id] 赋值
pos_idx = t.find('pos[rels[i].id]', idx)

# 找内圈节点画圈的地方
inner_circle_idx = t.find('p.ir', idx)

# 找外圈节点画圈的地方  
outer_circle_idx = t.find('p.or', idx)

# 找日主圈画圈的地方
dm_circle_idx = t.find('r="50"', idx)

print('rels_idx:', rels_idx)
print('rels_end:', rels_end)
print('pos_idx:', pos_idx)
print('inner_circle_idx:', inner_circle_idx)
print('outer_circle_idx:', outer_circle_idx)
print('dm_circle_idx:', dm_circle_idx)

# 打印日主圈附近的代码
print('\n日主圈附近:')
print(t[dm_circle_idx-100:dm_circle_idx+150])
