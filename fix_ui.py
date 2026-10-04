import sys
sys.stdout.reconfigure(encoding='utf-8')

with open('index.html','r',encoding='utf-8') as f:
    t=f.read()

# 1. 改按钮
old='🔮 前世今生'
new='🔮 国学推理'
if old in t:
    t=t.replace(old,new,1)
    print('replaced button text')
else:
    print('button text not found')

# 2. 删除版本栏下方内容
idx=t.find('九燊工作室')
# 往前找 <div> 容器
start=idx
for i in range(idx-1, idx-500, -1):
    if t[i:i+4]=='<div':
        start=i
        break

# 往后找 </div> 闭合
end=idx
for i in range(idx+1, idx+1000):
    if t[i:i+6]=='</div>':
        end=i+6
        break

# 找这个 div 的父容器闭合
parent_end=end
for i in range(end, end+2000):
    if t[i:i+6]=='</div>':
        parent_end=i+6
        break

# 删除 [end, parent_end) 之间的内容
t=t[:end]+t[parent_end:]

print('deleted content between',end,'and',parent_end)

# 保存
with open('index.html','w',encoding='utf-8') as f:
    f.write(t)
print('saved')
