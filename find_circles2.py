import sys
sys.stdout.reconfigure(encoding='utf-8')
with open('index.html','r',encoding='utf-8') as f:
    t=f.read()

# 找 renderSheHuiGuanXi 函数中画内圈和外圈的代码
idx=t.find('function renderSheHuiGuanXi')

# 找内圈 circle
inner_circle = t.find('p.ir', idx)
print('内圈 circle 附近:')
print(t[inner_circle-100:inner_circle+200])
print()

# 找外圈 circle
outer_circle = t.find('p.or', idx)
print('外圈 circle 附近:')
print(t[outer_circle-100:outer_circle+200])
