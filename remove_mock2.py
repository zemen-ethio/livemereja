#!/usr/bin/env python
import sys

filepath = r'D:\PROJECT\Active-project\Personal -projects\Livemereja\project\livemereja\final-website\public\functions\proxy.js'

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Remove the getMockData function definition and its comment
# The exact pattern includes the empty line before and the closing brace after
old = '// Mock data generator (so your UI always shows something)\nfunction getMockData(host) {\n  const randomScore = Math.floor(Math.random() * 30) + 60; // 60-90\n  const grades = [\"A+\", \"A\", \"B\", \"C\", \"D\"];\n  const grade = grades[Math.floor(Math.random() * grades.length)];\n  return {\n    grade: grade,\n    score: randomScore,\n    tests: {\n      hsts: { score: randomScore > 70 ? 1 : 0 },\n      csp: { score: randomScore > 80 ? 1 : 0 }\n    }\n  };\n}\n'

new = '// Mock data generator removed - real Mozilla Observatory API data used instead\n'

if old in content:
    content = content.replace(old, new)
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    print('Function definition removed successfully')
else:
    print('Pattern not found for function definition')
    # Debug: show surrounding context
    idx = content.find('getMockData')
    if idx >= 0:
        print('Found getMockData at index', idx)
        print('Context:', repr(content[idx-20:idx+200]))

# Also remove the remaining usage of getMockData
content = content.replace('getMockData(host)', '')

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

# Verify
with open(filepath, 'r', encoding='utf-8') as f:
    check = f.read()
    
print(f'getMockData remaining: {check.count("getMockData")}')
print(f'function getMockData remaining: {"function getMockData" in check}')