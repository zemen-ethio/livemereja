#!/usr/bin/env python
import sys

filepath = r'D:\PROJECT\Active-project\Personal -projects\Livemereja\project\livemereja\final-website\public\functions\proxy.js'

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Remove the getMockData function definition and its comment
old = '// Mock data generator (so your UI always shows something)\nfunction getMockData(host) {\n  const randomScore = Math.floor(Math.random() * 30) + 60; // 60-90\n  const grades = ["A+", "A", "B", "C", "D"];\n  const grade = grades[Math.floor(Math.random() * grades.length)];\n  return {\n    grade: grade,\n    score: randomScore,\n    tests: {\n      hsts: { score: randomScore > 70 ? 1 : 0 },\n      csp: { score: randomScore > 80 ? 1 : 0 }\n    }\n  };\n}\n'

new = '// Mock data generator removed - real Mozilla Observatory API data used instead\n'

if old in content:
    content = content.replace(old, new)
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    print('Function definition removed successfully')
else:
    print('Pattern not found for function definition')
    # Try to find what's there
    if 'getMockData' in content:
        print('getMockData still exists in file')
    else:
        print('getMockData not found')

# Also remove the two usages of getMockData
content2 = content
usages = content2.count('getMockData')
if usages > 0:
    # Replace getMockData(host) with appropriate fallback
    # Since we removed the mock data function, we'll just return an error response
    content2 = content2.replace(
        "return new Response(JSON.stringify(getMockData(host)), { headers: { 'Content-Type': 'application/json' } });",
        "return new Response(JSON.stringify({ error: 'Security scan data unavailable' }), { status: 500, headers: { 'Content-Type': 'application/json' } });"
    )
    # Replace the second usage (in catch block with comment)
    old_catch = "// Return mock data on any error\n      return new Response(JSON.stringify(getMockData(host)), { headers: { 'Content-Type': 'application/json' } });"
    new_catch = "// Return error instead of mock data\n      return new Response(JSON.stringify({ error: 'Security scan data unavailable' }), { status: 500, headers: { 'Content-Type': 'application/json' } });"
    content2 = content2.replace(old_catch, new_catch)
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content2)
    print(f'Removed {usages} usage(s) of getMockData')
else:
    print('No remaining usages of getMockData')

# Verify removal
with open(filepath, 'r', encoding='utf-8') as f:
    check = f.read()
    
getmock_count = check.count("getMockData")
print(f'getMockData remaining: {getmock_count}')
has_func = "function getMockData" in check
print(f'Function definition remaining: {has_func}')