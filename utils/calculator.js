/**
 * 点菜规则引擎
 * 基于七大点菜规则计算菜品分配
 */

/**
 * 主计算函数
 * @param {Object} input - 输入数据
 * @param {number} input.totalPeople - 总人数
 * @param {number} input.females - 女生数
 * @param {number} input.children - 小孩数
 * @param {number} input.elders - 老人数
 * @param {boolean} input.isDrinking - 是否酒局
 * @param {string} input.scene - 场景
 * @returns {Object} 计算结果
 */
function calculate(input) {
  const { totalPeople, females, children, elders, isDrinking } = input

  // 边界检查
  if (!totalPeople || totalPeople < 1) {
    return null
  }

  // 规则1：菜品数量 ≥ 人数 × 1.5
  let totalDishes = Math.ceil(totalPeople * 1.5)

  // 规则2：荤菜数量 ≤ 人数，剩下的点素菜
  let meatDishes = Math.min(totalPeople, totalDishes)
  let vegDishes = totalDishes - meatDishes

  // 规则3：每四个人加一个硬菜，硬菜包含在荤菜里
  // 特殊规则：≥3人时至少有1个硬菜
  let hardDishes = totalPeople >= 3 ? Math.max(1, Math.floor(totalPeople / 4)) : 0
  // 硬菜包含在荤菜数内，不做额外加法

  // 规则4：每四个人加一个汤菜
  let soupDishes = Math.floor(totalPeople / 4)
  if (soupDishes < 1 && totalPeople >= 3) {
    soupDishes = 1
  }
  // 判断汤类型
  let soupType = females >= totalPeople / 2 ? 'veg' : 'meat'

  // 规则2补充：女生多 → 增加甜品
  let desserts = 0
  if (females > totalPeople / 2) {
    desserts += 1
  }
  if (females > totalPeople * 0.7) {
    desserts += 1
  }

  // 规则2补充：小孩多 → 增加油炸物
  let friedDishes = 0
  if (children >= 2) {
    friedDishes += 1
  }
  if (children >= 4) {
    friedDishes += 1
  }

  // 规则2补充：老人多 → 增加素菜
  let tips = []
  if (elders > totalPeople / 3) {
    vegDishes += 1
    meatDishes -= 1
    tips.push('👴 老人较多，已适当增加素菜')
  }

  // 规则7：酒局 → 增加凉菜
  let coldDishes = 0
  if (isDrinking) {
    coldDishes = Math.max(1, Math.ceil(totalPeople / 4))
    tips.push('🍺 酒局模式已开启，已增加凉菜建议')
  }

  // 重新计算总数
  totalDishes = meatDishes + vegDishes + desserts + friedDishes + coldDishes

  // 女生多提示
  if (females > totalPeople / 2) {
    tips.push('👩 女生较多，已增加甜品')
  }

  // 小孩多提示
  if (children >= 2) {
    tips.push('👶 小朋友较多，已增加油炸类食物')
  }

  // 硬菜提示
  if (hardDishes > 0) {
    tips.push('🥩 硬菜已包含在荤菜数量内，请注意选择' + getHardDishExamples(totalPeople))
  }

  // 汤菜提示
  if (soupDishes > 0) {
    const soupLabel = soupType === 'meat' ? '肉汤（计入荤菜）' : '素汤（计入素菜）'
    tips.push('🍲 建议点' + soupDishes + '个汤菜（' + soupLabel + '）')
  }

  // 口味谨慎提示（规则6）
  tips.push('💡 拿不准口味时，红烧肉、爆炒腰花、海鲜类建议慎点')

  return {
    totalDishes,
    meatDishes,
    vegDishes,
    hardDishes,
    soupDishes,
    soupType,
    desserts,
    friedDishes,
    coldDishes,
    tips
  }
}

/**
 * 获取硬菜示例
 */
function getHardDishExamples(totalPeople) {
  const examples = ['清蒸鱼', '烤鸭', '红烧肘子', '大闸蟹', '羊排']
  const count = Math.min(totalPeople >= 8 ? 3 : 2, examples.length)
  return '，如：' + examples.slice(0, count).join('、')
}

/**
 * 生成简洁版文字摘要
 */
function generateSimpleText(result, totalPeople) {
  if (!result) return ''

  let text = '今日点菜建议（' + totalPeople + '人）\n'

  if (result.meatDishes > 0) {
    text += '🥩 荤菜 × ' + result.meatDishes
    if (result.hardDishes > 0) {
      text += '（含硬菜 × ' + result.hardDishes + '）'
    }
    text += '\n'
  }

  if (result.vegDishes > 0) {
    text += '🥦 素菜 × ' + result.vegDishes + '\n'
  }

  if (result.soupDishes > 0) {
    text += '🍲 汤菜 × ' + result.soupDishes + '\n'
  }

  if (result.desserts > 0) {
    text += '🍮 甜品 × ' + result.desserts + '\n'
  }

  if (result.friedDishes > 0) {
    text += '🍤 油炸 × ' + result.friedDishes + '\n'
  }

  if (result.coldDishes > 0) {
    text += '🥗 凉菜 × ' + result.coldDishes + '\n'
  }

  return text.trim()
}

/**
 * 生成详细版文字摘要
 */
function generateDetailText(result, totalPeople) {
  if (!result) return ''

  let text = '【今日点菜建议 · ' + totalPeople + '人聚餐】\n\n'
  text += '荤菜共' + result.meatDishes + '道'
  if (result.hardDishes > 0) {
    text += '（其中硬菜' + result.hardDishes + '道）'
  }
  text += '\n'

  text += '素菜共' + result.vegDishes + '道\n'

  if (result.soupDishes > 0) {
    text += '汤菜' + result.soupDishes + '道（'
    text += result.soupType === 'meat' ? '肉汤' : '素汤'
    text += '）\n'
  }

  if (result.desserts > 0) {
    text += '甜品' + result.desserts + '份\n'
  }

  if (result.friedDishes > 0) {
    text += '油炸类食物' + result.friedDishes + '份\n'
  }

  if (result.coldDishes > 0) {
    text += '凉菜' + result.coldDishes + '份\n'
  }

  text += '\n---\n'
  text += '小贴士：尽量覆盖鸡鸭牛羊鱼虾，避免重复哦～\n'
  text += '⚠️ 拿不准口味时，油腻内脏和海鲜建议慎点'

  return text.trim()
}

module.exports = {
  calculate,
  generateSimpleText,
  generateDetailText
}
