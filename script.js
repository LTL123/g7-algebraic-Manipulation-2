const problemEl = document.getElementById('problem');
const answerDisplay = document.getElementById('answer-display');
const resultEl = document.getElementById('result');
const level1Btn = document.getElementById('level1');
const level2Btn = document.getElementById('level2');
const level3Btn = document.getElementById('level3');
const submitBtn = document.getElementById('submit');
const symbolBtns = document.querySelectorAll('.symbol-btn');
const clearBtn = document.getElementById('clear-btn');

let currentLevel = 1;
let correctAnswer;

// 统计变量
let totalAttempts = 0;
let correctAttempts = 0;

// 更新统计显示
function updateStats() {
    document.getElementById('attempts-count').textContent = totalAttempts;
    document.getElementById('correct-count').textContent = correctAttempts;
    
    const accuracy = totalAttempts > 0 ? Math.round((correctAttempts / totalAttempts) * 100) : 0;
    document.getElementById('accuracy-rate').textContent = accuracy + '%';
}

// 重置统计数据
function resetStats() {
    totalAttempts = 0;
    correctAttempts = 0;
    updateStats();
}

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 生成包含负数的随机系数
function getRandomCoefficient(min, max) {
    let coeff = getRandomInt(min, max);
    // 30%的概率生成负数
    if (Math.random() < 0.3) {
        coeff = -coeff;
    }
    return coeff;
}

// 格式化系数显示
function formatCoefficient(coeff, isFirst = false) {
    if (isFirst) {
        if (coeff === 1) return '';
        if (coeff === -1) return '-';
        return coeff.toString();
    } else {
        if (coeff === 1) return ' + ';
        if (coeff === -1) return ' - ';
        if (coeff > 0) return ` + ${coeff}`;
        return ` - ${Math.abs(coeff)}`;
    }
}

// 格式化常数显示
function formatConstant(num) {
    if (num > 0) return ` + ${num}`;
    if (num < 0) return ` - ${Math.abs(num)}`;
    return '';
}

function generateProblem() {
    let problem = '';
    let a, b, c, d, e, f;
    answerDisplay.textContent = '';
    switch (currentLevel) {
        case 1:
            a = getRandomCoefficient(1, 8);
            b = getRandomCoefficient(1, 8);
            c = getRandomCoefficient(1, 10);
            
            let term1 = `${formatCoefficient(a, true)}x`;
            let term2 = `${formatCoefficient(b)}x`;
            let term3 = formatConstant(c);
            
            problem = `${term1}${term2}${term3}`.trim();
            
            let sum_x = a + b;
            if (sum_x === 0) {
                correctAnswer = c.toString();
            } else {
                correctAnswer = `${sum_x}x+${c}`;
            }
            break;
        case 2:
            a = getRandomCoefficient(1, 8);
            b = getRandomCoefficient(1, 8);
            c = getRandomCoefficient(1, 8);
            d = getRandomCoefficient(1, 8);
            
            let term1_2 = `${formatCoefficient(a, true)}x`;
            let term2_2 = `${formatCoefficient(b)}y`;
            let term3_2 = `${formatCoefficient(c)}x`;
            let term4_2 = `${formatCoefficient(d)}y`;
            
            problem = `${term1_2}${term2_2}${term3_2}${term4_2}`.trim();

            let sum_x_2 = a + c;
            let sum_y_2 = b + d;
            let answer_parts = [];
            if (sum_x_2 !== 0) {
                answer_parts.push(`${sum_x_2}x`);
            }
            if (sum_y_2 !== 0) {
                answer_parts.push(`${sum_y_2 > 0 && answer_parts.length > 0 ? '+' : ''}${sum_y_2}y`);
            }
            correctAnswer = answer_parts.join('');
            break;
        case 3:
            // 添加更复杂的分配律问题，包含二元项
            const problemType = getRandomInt(1, 3);
            if (problemType === 1) {
                // 类型1: a(bx + cy)
                a = getRandomCoefficient(2, 5);
                b = getRandomCoefficient(1, 5);
                c = getRandomCoefficient(1, 5);
                
                let innerTerm1 = `${formatCoefficient(b, true)}x`;
                let innerTerm2 = `${formatCoefficient(c)}y`;
                problem = `${a}(${innerTerm1}${innerTerm2}`.trim() + `)`;
                correctAnswer = `${a*b}x+${a*c}y`;
            } else if (problemType === 2) {
                // 类型2: a(bx + c) + d(ex + f)
                a = getRandomCoefficient(2, 4);
                b = getRandomCoefficient(1, 4);
                c = getRandomCoefficient(1, 5);
                d = getRandomCoefficient(2, 4);
                e = getRandomCoefficient(1, 4);
                f = getRandomCoefficient(1, 5);
                
                let innerTerm1_1 = `${formatCoefficient(b, true)}x`;
                let innerTerm1_2 = formatConstant(c);
                let innerTerm2_1 = `${formatCoefficient(e, true)}x`;
                let innerTerm2_2 = formatConstant(f);
                
                problem = `${a}(${innerTerm1_1}${innerTerm1_2}) + ${d}(${innerTerm2_1}${innerTerm2_2})`;
                correctAnswer = `${a*b + d*e}x+${a*c + d*f}`;
            } else {
                // 类型3: a(bxy + c)
                a = getRandomCoefficient(2, 4);
                b = getRandomCoefficient(1, 3);
                c = getRandomCoefficient(1, 5);
                
                let innerTerm1 = `${formatCoefficient(b, true)}xy`;
                let innerTerm2 = formatConstant(c);
                problem = `${a}(${innerTerm1}${innerTerm2}`.trim() + `)`;
                correctAnswer = `${a*b}xy+${a*c}`;
            }
            break;
        case 4:
            // 添加包含x*y²等复杂项的问题
            const problemType4 = getRandomInt(1, 4);
            if (problemType4 === 1) {
                // 类型1: axy² + bxy² + cx
                a = getRandomCoefficient(1, 5);
                b = getRandomCoefficient(1, 5);
                c = getRandomCoefficient(1, 5);
                
                let term1_4 = `${formatCoefficient(a, true)}xy²`;
                let term2_4 = `${formatCoefficient(b)}xy²`;
                let term3_4 = `${formatCoefficient(c)}x`;
                
                problem = `${term1_4}${term2_4}${term3_4}`.trim();

                let sum_xy2 = a + b;
                let answer_parts_4_1 = [];
                if (sum_xy2 !== 0) {
                    answer_parts_4_1.push(`${sum_xy2}xy²`);
                }
                if (c !== 0) {
                    answer_parts_4_1.push(`${c > 0 && answer_parts_4_1.length > 0 ? '+' : ''}${c}x`);
                }
                correctAnswer = answer_parts_4_1.join('');
            } else if (problemType4 === 2) {
                // 类型2: ax²y + bx²y + cxy
                a = getRandomCoefficient(1, 5);
                b = getRandomCoefficient(1, 5);
                c = getRandomCoefficient(1, 5);
                
                let term1_4 = `${formatCoefficient(a, true)}x²y`;
                let term2_4 = `${formatCoefficient(b)}x²y`;
                let term3_4 = `${formatCoefficient(c)}xy`;
                
                problem = `${term1_4}${term2_4}${term3_4}`.trim();

                let sum_x2y = a + b;
                let answer_parts_4_2 = [];
                if (sum_x2y !== 0) {
                    answer_parts_4_2.push(`${sum_x2y}x²y`);
                }
                if (c !== 0) {
                    answer_parts_4_2.push(`${c > 0 && answer_parts_4_2.length > 0 ? '+' : ''}${c}xy`);
                }
                correctAnswer = answer_parts_4_2.join('');
            } else if (problemType4 === 3) {
                // 类型3: axy + bx²y + cxy²
                a = getRandomCoefficient(1, 5);
                b = getRandomCoefficient(1, 5);
                c = getRandomCoefficient(1, 5);
                
                let term1_4 = `${formatCoefficient(a, true)}xy`;
                let term2_4 = `${formatCoefficient(b)}x²y`;
                let term3_4 = `${formatCoefficient(c)}xy²`;
                
                problem = `${term1_4}${term2_4}${term3_4}`.trim();
                correctAnswer = `${a}xy+${b}x²y+${c}xy²`;
            } else {
                // 类型4: a(bxy² + cx) 分配律
                a = getRandomCoefficient(2, 4);
                b = getRandomCoefficient(1, 3);
                c = getRandomCoefficient(1, 4);
                
                let innerTerm1 = `${formatCoefficient(b, true)}xy²`;
                let innerTerm2 = `${formatCoefficient(c)}x`;
                problem = `${a}(${innerTerm1}${innerTerm2}`.trim() + `)`;
                correctAnswer = `${a*b}xy²+${a*c}x`;
            }
            break;
    }
    problemEl.innerHTML = problem
        .replace(/\+/g, ' + ')
        .replace(/\-/g, ' − ')
        .replace(/\*/g, ' · ')
        .replace(/x²/g, '<i>x</i><sup>2</sup>')
        .replace(/y²/g, '<i>y</i><sup>2</sup>')
        .replace(/xy²/g, '<i>x</i><i>y</i><sup>2</sup>')
        .replace(/x²y/g, '<i>x</i><sup>2</sup><i>y</i>')
        .replace(/xy/g, '<i>x</i><i>y</i>')
        .replace(/(\d+)x/g, '$1<i>x</i>')
        .replace(/(\d+)y/g, '$1<i>y</i>')
        .replace(/\bx\b/g, '<i>x</i>')
        .replace(/\by\b/g, '<i>y</i>');
}

level1Btn.addEventListener('click', () => {
    currentLevel = 1;
    generateProblem();
});

level2Btn.addEventListener('click', () => {
    currentLevel = 2;
    generateProblem();
});

level3Btn.addEventListener('click', () => {
    currentLevel = 3;
    generateProblem();
});

const level4Btn = document.createElement('button');
level4Btn.textContent = 'Level 4';
level4Btn.addEventListener('click', () => {
    currentLevel = 4;
    generateProblem();
});
document.querySelector('.level-selector').appendChild(level4Btn);

function addToAnswer(value) {
    answerDisplay.innerHTML += value;
}

// 为符号按钮添加事件监听器
document.getElementById('btn-x').addEventListener('click', () => addToAnswer('<i>x</i>'));
document.getElementById('btn-x2').addEventListener('click', () => addToAnswer('<i>x</i>²'));
document.getElementById('btn-y').addEventListener('click', () => addToAnswer('<i>y</i>'));
document.getElementById('btn-y2').addEventListener('click', () => addToAnswer('<i>y</i>²'));
document.getElementById('btn-plus').addEventListener('click', () => addToAnswer('+'));
document.getElementById('btn-minus').addEventListener('click', () => addToAnswer('−'));
document.getElementById('btn-multiply').addEventListener('click', () => addToAnswer('·'));

// 为数字按钮添加事件监听器
for (let i = 0; i <= 9; i++) {
    document.getElementById(`btn-${i}`).addEventListener('click', () => addToAnswer(i.toString()));
}

clearBtn.addEventListener('click', () => {
    answerDisplay.innerHTML = '';
});

function checkAnswer() {
    // 获取纯文本内容，去除HTML标签
    const userAnswer = answerDisplay.innerHTML
        .replace(/<i>/g, '')
        .replace(/<\/i>/g, '')
        .replace(/²/g, '²')
        .replace(/·/g, '*')
        .replace(/−/g, '-')
        .trim();
    if (!userAnswer) {
        resultEl.textContent = '请输入答案！';
        resultEl.style.color = 'red';
        return;
    }
    
    // 增加尝试次数
    totalAttempts++;
    
    try {
        // 将用户输入和正确答案转换为可比较的格式
        let userFormatted = userAnswer
            .replace(/x²/g, 'x^2')
            .replace(/y²/g, 'y^2')
            .replace(/\*/g, '*')
            .replace(/\s+/g, ''); // 移除空格
        
        let correctFormatted = correctAnswer
            .replace(/x²/g, 'x^2')
            .replace(/y²/g, 'y^2')
            .replace(/\s+/g, ''); // 移除空格
        
        // 使用math.js解析表达式
        const userExpr = math.parse(userFormatted);
        const correctExpr = math.parse(correctFormatted);
        
        // 比较表达式
        if (userExpr.toString() === correctExpr.toString()) {
            // 增加正确次数
            correctAttempts++;
            resultEl.textContent = '正确！很棒！';
            resultEl.style.color = 'green';
            
            // 更新统计显示
            updateStats();
            
            // 只有答对了才跳转到下一题
            setTimeout(() => {
                resultEl.textContent = '';
                answerDisplay.innerHTML = '';
                generateProblem();
            }, 2000);
        } else {
            // 尝试简化后比较
            const userSimplified = math.simplify(userExpr).toString();
            const correctSimplified = math.simplify(correctExpr).toString();
            
            if (userSimplified === correctSimplified) {
                // 增加正确次数
                correctAttempts++;
                resultEl.textContent = '正确！很棒！';
                resultEl.style.color = 'green';
                
                // 更新统计显示
                updateStats();
                
                // 只有答对了才跳转到下一题
                setTimeout(() => {
                    resultEl.textContent = '';
                    answerDisplay.innerHTML = '';
                    generateProblem();
                }, 2000);
            } else {
                resultEl.textContent = '答案不正确，请再试一次！';
                resultEl.style.color = 'red';
                
                // 更新统计显示
                updateStats();
                
                // 答错了不跳转，让用户继续尝试
                // 3秒后清除错误提示，但保持当前题目和用户输入
                setTimeout(() => {
                    resultEl.textContent = '';
                }, 3000);
            }
        }
    } catch (error) {
        resultEl.textContent = '输入格式错误，请检查您的答案！';
        resultEl.style.color = 'red';
        
        // 更新统计显示
        updateStats();
        
        // 格式错误也不跳转，让用户修正输入
        setTimeout(() => {
            resultEl.textContent = '';
        }, 3000);
    }
}

submitBtn.addEventListener('click', checkAnswer);

// 重置统计按钮事件监听器
const resetStatsBtn = document.getElementById('reset-stats');
resetStatsBtn.addEventListener('click', () => {
    if (confirm('确定要重置所有统计数据吗？')) {
        resetStats();
    }
});

generateProblem();