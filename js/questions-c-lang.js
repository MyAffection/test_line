// ============================================================
// 嵌入式 C 语言题库（共 24 题，中等难度）
// 变量名：QUESTIONS_C_LANG
// 覆盖：volatile / static / const 指针 / 位运算 / 大小端 /
//       内存分段 / 结构体对齐 / 宏陷阱 / 指针与内存安全
// ============================================================

const QUESTIONS_C_LANG = [
  // ============ 单选（10 题） ============
  {
    id: 'clang-01',
    category: '嵌入式 C 语言',
    type: 'single',
    question: 'volatile 关键字的主要作用是（ ）',
    options: [
      '告诉编译器该变量可能被中断或硬件意外修改，每次访问都从内存重新读取，禁止寄存器缓存优化',
      '让变量变为只读，不可修改',
      '将变量存储到 ROM 中',
      '提高程序执行速度'
    ],
    answer: 'A',
    explanation: 'volatile 告诉编译器"该变量的值可能在意想不到的地方被改变"（如中断服务函数、硬件寄存器、DMA），因此每次访问都必须真正读写内存，禁止编译器把它缓存到寄存器或用常数替换。它不提供只读、原子性等语义。'
  },
  {
    id: 'clang-02',
    category: '嵌入式 C 语言',
    type: 'single',
    question: 'static 修饰函数内的局部变量，其特点是（ ）',
    options: [
      '静态存储期，只初始化一次，函数退出后值仍然保留',
      '每次调用函数都重新初始化',
      '作用域扩展到整个程序（全局可见）',
      '存储在栈上，随函数调用创建销毁'
    ],
    answer: 'A',
    explanation: 'static 局部变量具有静态存储期（存于 .data/.bss 段而非栈），只在第一次执行到定义处初始化一次，之后每次进入函数都保留上一次的值；但其作用域仍局限于该函数内部。'
  },
  {
    id: 'clang-03',
    category: '嵌入式 C 语言',
    type: 'single',
    question: '声明 int const *p 的含义是（ ）',
    options: [
      'p 指向的内容不能通过 p 修改（指向常量的指针）',
      '指针 p 本身不能修改（常指针）',
      'p 和它所指向的内容都不能修改',
      'p 和内容都可以修改'
    ],
    answer: 'A',
    explanation: 'int const *p 与 const int *p 等价：p 是一个"指向 const int 的指针"，不能通过 *p 修改所指内容，但 p 本身可以指向别处。而 int * const p 才表示 p 本身不可修改。'
  },
  {
    id: 'clang-04',
    category: '嵌入式 C 语言',
    type: 'single',
    question: '要将 32 位变量 x 的第 3 位清零（其他位保持不变），正确的写法是（ ）',
    options: [
      'x &= ~(1 << 3)',
      'x |= (1 << 3)',
      'x ^= (1 << 3)',
      'x = x >> 3'
    ],
    answer: 'A',
    explanation: '~(1<<3) 得到除第 3 位外全为 1 的掩码，与 x 相与即可把第 3 位清零且不影响其他位。|= 是置位，^= 是取反（翻转），>> 是右移，都不符合"清零"要求。'
  },
  {
    id: 'clang-05',
    category: '嵌入式 C 语言',
    type: 'single',
    question: '小端（Little-Endian）模式下，32 位数据 0x12345678 写入起始地址 0x20000000 的内存，则 0x20000000 处存放的字节是（ ）',
    options: ['0x12', '0x78', '0x34', '0x56'],
    answer: 'B',
    explanation: '小端模式：低字节存放在低地址。0x12345678 的最低位字节是 0x78，存放在起始地址 0x20000000；其后依次是 0x56、0x34、0x12。ARM 处理器复位后默认小端。'
  },
  {
    id: 'clang-06',
    category: '嵌入式 C 语言',
    type: 'single',
    question: '声明 int (*p)[10] 表示（ ）',
    options: [
      '数组指针：p 是指向"含 10 个 int 的数组"的指针',
      '指针数组：p 是含 10 个 int 指针的数组',
      '函数指针：p 指向返回 int 的函数',
      'p 是长度为 10 的 int 数组'
    ],
    answer: 'A',
    explanation: '括号使 * 先与 p 结合，p 是指针，指向 int[10] 类型。而 int *p[10]（无括号）则是数组：10 个 int* 元素的指针数组。二者容易混淆。'
  },
  {
    id: 'clang-07',
    category: '嵌入式 C 语言',
    type: 'single',
    question: 'C 语言中用 malloc 动态分配的内存位于（ ）区域。',
    options: ['栈', '堆', '.data 段', '.bss 段'],
    answer: 'B',
    explanation: 'malloc/calloc/realloc 从堆（heap）分配内存，需用 free 释放。栈存放局部变量和函数调用信息；.data 存放已初始化的全局/静态变量；.bss 存放未初始化（默认 0）的全局/静态变量。'
  },
  {
    id: 'clang-08',
    category: '嵌入式 C 语言',
    type: 'single',
    question: '32 位 ARM 编译器（默认 4 字节对齐）下，struct { char a; int b; } 的 sizeof 通常是（ ）',
    options: ['5 字节', '6 字节', '8 字节', '4 字节'],
    answer: 'C',
    explanation: '结构体按最大成员对齐：char a 占 1 字节，int b 需要 4 字节对齐，因此 a 后填充 3 字节，总大小为 1 + 3 + 4 = 8 字节。可用 #pragma pack(1) 或 __attribute__((packed)) 取消填充，但可能影响访问效率。'
  },
  {
    id: 'clang-09',
    category: '嵌入式 C 语言',
    type: 'single',
    question: 'switch-case 中某个 case 分支末尾漏写了 break，会发生（ ）',
    options: [
      '发生 fall-through，继续执行下一个 case 分支的语句',
      '编译报错',
      '立即退出整个 switch',
      '一定跳转到 default 分支'
    ],
    answer: 'A',
    explanation: 'C 语言中 case 只是入口标签，执行完一个分支后若没有 break/return 会"贯穿"到下一个 case 继续执行（fall-through）。这是常见 bug 来源，需要每个分支显式 break。'
  },
  {
    id: 'clang-10',
    category: '嵌入式 C 语言',
    type: 'single',
    question: '定义宏 #define SQUARE(x) ((x)*(x)) 后，调用 SQUARE(a++) 会（ ）',
    options: [
      '宏展开后 a 被求值两次，产生不可预期的副作用',
      '结果一定正确',
      '编译报错',
      'a 的值不会改变'
    ],
    answer: 'A',
    explanation: '宏是纯文本替换：SQUARE(a++) 展开为 ((a++)*(a++))，a 被自增两次且求值顺序未定义，结果不可预期。应避免向宏实参传入带副作用（++、--、函数调用等）的表达式。'
  },

  // ============ 判断（6 题） ============
  {
    id: 'clang-11',
    category: '嵌入式 C 语言',
    type: 'judge',
    question: 'C 标准规定 char 类型默认是有符号（signed）的。',
    answer: '错',
    explanation: 'C 标准没有规定 char 是 signed 还是 unsigned，由具体实现决定：ARM 编译器默认 char 为 unsigned，x86 平台通常为 signed。需要明确符号时应使用 signed char 或 unsigned char。'
  },
  {
    id: 'clang-12',
    category: '嵌入式 C 语言',
    type: 'judge',
    question: 'memcpy 不保证内存区域重叠时的复制结果正确，重叠区域应使用 memmove。',
    answer: '对',
    explanation: 'memcpy 的源和目标区域重叠属于未定义行为；memmove 内部会判断复制方向，保证重叠区域也能正确复制。'
  },
  {
    id: 'clang-13',
    category: '嵌入式 C 语言',
    type: 'judge',
    question: '局部变量若未显式初始化，其初值是随机的（栈上的残留值），使用前必须赋值。',
    answer: '对',
    explanation: '自动存储期的局部变量未初始化时内容不确定（栈内存残留值），直接读取是未定义行为。这与全局/静态变量不同（后者默认 0）。'
  },
  {
    id: 'clang-14',
    category: '嵌入式 C 语言',
    type: 'judge',
    question: 'volatile 关键字可以保证多任务或中断并发访问同一变量时的原子性。',
    answer: '错',
    explanation: 'volatile 只阻止编译器优化（保证每次从内存读写），不提供原子性，也不能防止竞态。对"读-改-写"序列或跨中断/任务共享的变量，仍需临界区、原子操作或锁来保护。'
  },
  {
    id: 'clang-15',
    category: '嵌入式 C 语言',
    type: 'judge',
    question: '未显式初始化的全局变量（静态存储期）默认值为 0，通常存放在 .bss 段。',
    answer: '对',
    explanation: '静态存储期变量（全局变量、static 变量）未初始化时默认 0，放在 .bss 段，启动时由启动代码清零，不占用 Flash 存储；显式初始化过的则放在 .data 段。'
  },
  {
    id: 'clang-16',
    category: '嵌入式 C 语言',
    type: 'judge',
    question: '指针变量加 1 时，其地址值按所指向类型的字节大小递增。',
    answer: '对',
    explanation: '指针运算以所指类型为单位：int *p 时 p+1 的地址增加 sizeof(int)（32 位平台通常 4 字节）；char *q 时 q+1 只增加 1 字节。'
  },

  // ============ 填空（5 题） ============
  {
    id: 'clang-17',
    category: '嵌入式 C 语言',
    type: 'blank',
    question: '被中断服务函数与主程序共享、且会在中断中被修改的变量，应使用 ___ 关键字修饰，防止编译器优化（填关键字）。',
    answer: ['volatile'],
    explanation: 'volatile 保证每次访问都从内存读取最新值，防止编译器把变量缓存在寄存器中导致主程序读到旧值。仅加 volatile 还不够时（如多字节读写），还需临界区保护。'
  },
  {
    id: 'clang-18',
    category: '嵌入式 C 语言',
    type: 'blank',
    question: '将变量 x 的第 5 位置 1（其他位不变）的表达式是：x ___ (1 << 5)（在横线处填运算符）。',
    answer: ['|=', 'x |=', 'x|='],
    explanation: '按位或赋值 x |= (1<<5) 把第 5 位置 1 且不影响其他位。清零用 &= ~(1<<n)，翻转用 ^= (1<<n)。'
  },
  {
    id: 'clang-19',
    category: '嵌入式 C 语言',
    type: 'blank',
    question: '无符号整数 x 除以 8 的余数，可用位运算 x ___ 7 快速求得（填运算符）。',
    answer: ['&', 'x &', 'x&'],
    explanation: '对 2 的整数次幂取模等价于按位与（幂值-1）：x % 8 == x & 7。同理，x % 2 == x & 1，x / 8 == x >> 3（无符号数）。'
  },
  {
    id: 'clang-20',
    category: '嵌入式 C 语言',
    type: 'blank',
    question: 'STM32（32 位 ARM）中，一个指针变量占用 ___ 字节（填数字）。',
    answer: ['4', '4字节', '4byte', '4 bytes'],
    explanation: '32 位系统指针宽度与地址总线一致，占 4 字节（可寻址 4GB 空间）；64 位系统指针占 8 字节。'
  },
  {
    id: 'clang-21',
    category: '嵌入式 C 语言',
    type: 'blank',
    question: 'C 语言中空指针通常用宏 ___ 表示（填宏名，大写）。',
    answer: ['null', 'NULL'],
    explanation: 'NULL 是标准库定义的空指针常量（通常为 ((void*)0) 或 0），用于表示指针不指向任何有效对象。'
  },

  // ============ 程序找错（3 题） ============
  {
    id: 'clang-22',
    category: '嵌入式 C 语言',
    type: 'program',
    question: '阅读下列代码，指出其中最主要的问题：',
    code: `int *p;
*p = 100;   // 给 p 指向的位置赋值`,
    options: [
      '指针 p 未初始化（野指针），解引用写入非法内存，导致程序崩溃或破坏数据',
      '语法错误，不能解引用 int 指针',
      '不能给 int 赋 100',
      '代码没有问题'
    ],
    answer: 'A',
    explanation: 'p 声明后未初始化，其值是不确定的"野指针"，*p = 100 会向未知地址写入，可能访问非法地址导致 HardFault，或破坏其他变量/外设寄存器。使用指针前必须先让它指向合法内存（如 &变量 或 malloc 的结果）。'
  },
  {
    id: 'clang-23',
    category: '嵌入式 C 语言',
    type: 'program',
    question: '阅读下列代码，指出其中最主要的问题：',
    code: `void func(void)
{
    char *buf = malloc(100);
    strcpy(buf, "hello");
    // 函数结束前没有 free(buf)
}`,
    options: [
      '动态分配的 buf 未释放，每次调用该函数都会泄漏 100 字节内存',
      'malloc 的参数错误',
      'strcpy 会导致越界',
      '代码没有问题'
    ],
    answer: 'A',
    explanation: 'malloc 分配的内存必须由 free 释放，否则函数返回后 buf 指针丢失，这块堆内存无法再被回收，反复调用会造成内存泄漏，在长时间运行的嵌入式系统中最终耗尽堆内存。'
  },
  {
    id: 'clang-24',
    category: '嵌入式 C 语言',
    type: 'program',
    question: '阅读下列代码，指出其中最主要的问题：',
    code: `uint8_t arr[10];
for (int i = 0; i <= 10; i++)
{
    arr[i] = 0;
}`,
    options: [
      '循环条件 i <= 10 导致越界写 arr[10]，破坏相邻内存数据',
      '类型使用错误',
      '代码没有问题',
      '应该改用 malloc 分配数组'
    ],
    answer: 'A',
    explanation: '数组 arr 有效下标是 0~9，循环在 i==10 时写 arr[10]，越过数组边界，可能覆盖栈上相邻变量或造成缓冲区溢出漏洞。应改为 i < 10。'
  }
];

// ---------- 校验辅助（供 Node 环境自检） ----------
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { QUESTIONS_C_LANG };
}
