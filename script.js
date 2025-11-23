function generateCPNames() {
    const nameA = document.getElementById('name1').value.trim();
    const nameB = document.getElementById('name2').value.trim();
    const resultsList = document.getElementById('cp-name-list');

    // 1. 输入校验
    if (!nameA || !nameB) {
        alert("请输入两个名字！");
        return;
    }

    // 清空上次的结果
    resultsList.innerHTML = '';

    // 2. CP名生成规则及其流行度/权重
    // 权重越高，代表该模式越“流行”
    let cpNames = [
        // 模式 1: 各取一个字 (最常用，权重高)
        { 
            name: nameA.charAt(0) + nameB.charAt(0), 
            popularity: 95, 
            description: "A和B的首字组合" 
        },
        { 
            name: nameB.charAt(0) + nameA.charAt(0), 
            popularity: 90, 
            description: "B和A的首字组合" 
        },
        
        // 模式 2: 名字的最后一个字 (次常用，权重中等)
        { 
            name: nameA.slice(-1) + nameB.slice(-1), 
            popularity: 85, 
            description: "A和B的末字组合" 
        },
        { 
            name: nameB.slice(-1) + nameA.slice(-1), 
            popularity: 80, 
            description: "B和A的末字组合" 
        },

        // 模式 3: 各取一字交叉组合 (常用，权重中等)
        { 
            name: nameA.charAt(0) + nameB.slice(-1), 
            popularity: 75, 
            description: "A的首字 + B的末字" 
        },
        { 
            name: nameB.charAt(0) + nameA.slice(-1), 
            popularity: 70, 
            description: "B的首字 + A的末字" 
        },
        
        // 模式 4: 名字的中间字 (适用于三字名，权重较低)
        { 
            name: nameA.length >= 3 && nameB.length >= 3 ? nameA.charAt(1) + nameB.charAt(1) : null, 
            popularity: 60, 
            description: "A和B的中间字组合" 
        },
        
        // 模式 5: 完整的名字+代词 (略微非主流，权重更低)
        { 
            name: nameA + "的" + nameB, 
            popularity: 40, 
            description: "A的B (完整名)" 
        },
        { 
            name: nameA + nameB + "组合", 
            popularity: 35, 
            description: "AB组合 (完整名)" 
        },
    ];

    // 3. 过滤无效和重复的CP名
    let filteredNames = cpNames
        .filter(cp => cp.name && cp.name.length > 0) // 过滤掉因名字长度不足生成的 null
        .reduce((acc, current) => {
            // 确保名字不重复，如果重复，取更高的流行度
            let existing = acc.find(item => item.name === current.name);
            if (existing) {
                existing.popularity = Math.max(existing.popularity, current.popularity);
            } else {
                acc.push(current);
            }
            return acc;
        }, []);


    // 4. 按流行度降序排序
    filteredNames.sort((a, b) => b.popularity - a.popularity);


    // 5. 渲染结果到 HTML 列表
    if (filteredNames.length === 0) {
        resultsList.innerHTML = '<li>没有生成任何CP名。</li>';
        return;
    }

    filteredNames.forEach((cp, index) => {
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <span class="rank">No.${index + 1}</span>
            <span class="cp-name">**${cp.name}**</span>
            <span class="popularity">(${cp.description} | 流行度: ${cp.popularity})</span>
        `;
        resultsList.appendChild(listItem);
    });
}