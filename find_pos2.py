import sys
sys.stdout.reconfigure(encoding='utf-8')
with open('index.html','r',encoding='utf-8') as f:
    t=f.read()

# 找 renderSheHuiGuanXi 函数中 pos 赋值的地方
idx=t.find('function renderSheHuiGuanXi')

# 找 pos[rels[i].id] 的完整赋值
pos_idx = t.find('pos[rels[i].id]', idx)
print('pos[rels[i].id] at', pos_idx)
print(t[pos_idx-50:pos_idx+400])
