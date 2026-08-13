// ============================================================
// FreeRTOS 题库：任务与调度 + 同步与通信 + 内存与移植（共 76 题，中等难度）
// 变量名：QUESTIONS_FREERTOS
// ============================================================

const QUESTIONS_FREERTOS = [
  // ============ FreeRTOS 任务与调度（30 题） ============
  {
    id: 'rtos-task-01',
    category: 'FreeRTOS 任务与调度',
    type: 'single',
    question: 'FreeRTOS 中创建任务的 API 是（ ）',
    options: ['xTaskCreate', 'TaskCreate', 'xTaskNew', 'CreateTask'],
    answer: 'A',
    explanation: 'xTaskCreate(TaskFunction_t pxTask, const char *pcName, configSTACK_DEPTH_TYPE usStackDepth, void *pvParameters, UBaseType_t uxPriority, TaskHandle_t *pxCreatedTask)。CMSIS-RTOS 封装层则用 osThreadNew/osThreadCreate。'
  },
  {
    id: 'rtos-task-02',
    category: 'FreeRTOS 任务与调度',
    type: 'single',
    question: 'FreeRTOS 任务的四种状态是（ ）',
    options: [
      '运行态、就绪态、阻塞态、挂起态',
      '运行态、就绪态、睡眠态、死亡态',
      '运行态、等待态、停止态、销毁态',
      '只有运行态和就绪态'
    ],
    answer: 'A',
    explanation: 'FreeRTOS 任务状态：运行（Running）、就绪（Ready）、阻塞（Blocked，等待事件/延时中）、挂起（Suspended，vTaskSuspend 挂起，只能由 vTaskResume 恢复）。调度器只从就绪态任务中选择最高优先级的运行。'
  },
  {
    id: 'rtos-task-03',
    category: 'FreeRTOS 任务与调度',
    type: 'single',
    question: '关于 vTaskDelay 与 vTaskDelayUntil，下列说法正确的是（ ）',
    options: [
      'vTaskDelay 是相对延时（从调用时刻起算）；vTaskDelayUntil 是绝对延时，适合实现固定周期任务',
      'vTaskDelayUntil 比 vTaskDelay 执行速度快',
      '两者功能完全相同',
      'vTaskDelay 只能延时 1 个 tick'
    ],
    answer: 'A',
    explanation: 'vTaskDelay(x) 从调用时刻开始延时 x 个 tick；vTaskDelayUntil(&xLastWakeTime, xFrequency) 以绝对时刻为基准延时，能抵消任务执行时间波动，实现精确的固定周期执行。'
  },
  {
    id: 'rtos-task-04',
    category: 'FreeRTOS 任务与调度',
    type: 'judge',
    question: 'FreeRTOS 中任务优先级数值越大优先级越高；两个同优先级任务默认按时间片轮转调度。',
    answer: '对',
    explanation: '与 Cortex-M 中断优先级相反，FreeRTOS 任务优先级数值越大越高。当 configUSE_TIME_SLICING 开启（默认）且多个同优先级任务就绪时，每个任务运行一个 tick 后轮转。'
  },
  {
    id: 'rtos-task-05',
    category: 'FreeRTOS 任务与调度',
    type: 'judge',
    question: 'FreeRTOS 的空闲任务（Idle Task）优先级最高，负责回收被删除任务的资源，不能被删除。',
    answer: '错',
    explanation: '空闲任务由调度器自动创建，优先级最低（0 或 configIDLE_TASK_PRIORITY），在所有其他任务阻塞/挂起时运行，并负责释放被 vTaskDelete 删除任务占用的 TCB 与栈内存。它不能被阻塞，也不应被删除。'
  },
  {
    id: 'rtos-task-06',
    category: 'FreeRTOS 任务与调度',
    type: 'blank',
    question: 'FreeRTOS 中挂起任务用 vTaskSuspend，从挂起态恢复任务使用的 API 是 ___（填函数名）。',
    answer: ['vtaskresume', 'vTaskResume'],
    explanation: 'vTaskResume(任务句柄) 可将挂起态任务恢复到就绪态。若要从 ISR 中恢复任务，应使用 xTaskResumeFromISR。'
  },
  {
    id: 'rtos-task-07',
    category: 'FreeRTOS 任务与调度',
    type: 'program',
    question: '阅读下列代码，指出其中最主要的问题：',
    code: `// HighTask 优先级 3，LowTask 优先级 1
void HighTask(void *pvParameters)
{
    for (;;) { printf("High\\n"); }
}

void LowTask(void *pvParameters)
{
    for (;;) { printf("Low\\n"); }
}

int main(void)
{
    xTaskCreate(HighTask, "High", 128, NULL, 3, NULL);
    xTaskCreate(LowTask, "Low", 128, NULL, 1, NULL);
    vTaskStartScheduler();
    for (;;);
}`,
    options: [
      '两个任务都没有调用任何阻塞 API，抢占式调度下优先级 3 的任务一直占用 CPU，优先级 1 的任务永远得不到运行（饿死）',
      '任务的优先级写反了',
      '必须显式创建空闲任务，否则调度器无法启动',
      '任务函数必须带参数'
    ],
    answer: 'A',
    explanation: '就绪列表中始终存在最高优先级任务 HighTask（死循环且从不阻塞），抢占式调度不会切换到 LowTask，导致低优先级任务饿死。修复：在高优先级任务中加入 vTaskDelay 等阻塞操作主动让出 CPU。'
  },
  {
    id: 'rtos-task-08',
    category: 'FreeRTOS 任务与调度',
    type: 'single',
    question: 'xTaskCreate 中 usStackDepth 参数的单位是（ ）',
    options: ['字（word，4 字节，对 32 位机）', '字节（byte）', 'KB', 'tick'],
    answer: 'A',
    explanation: 'usStackDepth 表示栈深度的"字"数，不是字节数。Cortex-M3 上 1 字 = 4 字节，所以 128 表示 512 字节栈。'
  },
  {
    id: 'rtos-task-09',
    category: 'FreeRTOS 任务与调度',
    type: 'single',
    question: '任务句柄（TaskHandle_t）的主要用途是（ ）',
    options: [
      '对任务执行删除、挂起、恢复、通知等操作',
      '存放任务代码',
      '记录任务运行时间',
      '代替优先级'
    ],
    answer: 'A',
    explanation: '创建任务时可传入 &句柄，之后用句柄调用 vTaskDelete、vTaskSuspend、vTaskNotifyGive 等 API 操作该任务。'
  },
  {
    id: 'rtos-task-10',
    category: 'FreeRTOS 任务与调度',
    type: 'single',
    question: 'vTaskDelay 的延时单位是（ ）',
    options: ['系统节拍数（tick）', '毫秒直接写', '微秒', '秒'],
    answer: 'A',
    explanation: 'vTaskDelay(10) 表示延时 10 个 tick；若 configTICK_RATE_HZ=1000（1ms/tick）则延时 10ms。可用 pdMS_TO_TICKS(ms) 换算。'
  },
  {
    id: 'rtos-task-11',
    category: 'FreeRTOS 任务与调度',
    type: 'single',
    question: '时间片轮转（Time Slicing）调度的条件是（ ）',
    options: [
      '多个同优先级任务都处于就绪态，且 configUSE_TIME_SLICING 开启',
      '任务优先级各不相同',
      '任务都调用了 vTaskDelay',
      '只有一个任务'
    ],
    answer: 'A',
    explanation: '开启时间片后，同优先级就绪任务按 tick 轮流执行；若只有一个最高优先级任务就绪，则它独占 CPU 直到阻塞。'
  },
  {
    id: 'rtos-task-12',
    category: 'FreeRTOS 任务与调度',
    type: 'judge',
    question: '被 vTaskDelete 删除的任务，其占用的 TCB 和任务栈内存由空闲任务在合适时机回收。',
    answer: '对',
    explanation: 'vTaskDelete 只把任务移出调度并标记删除，实际内存回收发生在空闲任务运行时（heap_1 不支持删除任务，heap_4/5 可回收）。'
  },
  {
    id: 'rtos-task-13',
    category: 'FreeRTOS 任务与调度',
    type: 'judge',
    question: '任务函数必须是一个无限循环（for(;;) 或 while(1)），不能直接 return。',
    answer: '对',
    explanation: '任务函数返回会导致未定义行为（相当于任务退出但没有清理），FreeRTOS 文档要求任务函数永不返回；若要结束任务应调用 vTaskDelete(NULL)。'
  },
  {
    id: 'rtos-task-14',
    category: 'FreeRTOS 任务与调度',
    type: 'blank',
    question: '获取当前正在运行任务的句柄的 API 是 ___（填函数名）。',
    answer: ['xtaskgetcurrenttaskhandle', 'xTaskGetCurrentTaskHandle'],
    explanation: 'xTaskGetCurrentTaskHandle(void) 返回当前运行任务的句柄，可在任务内获取自身句柄，用于 vTaskDelete 自身等操作。'
  },
  {
    id: 'rtos-task-15',
    category: 'FreeRTOS 任务与调度',
    type: 'single',
    question: '任务栈溢出（Stack Overflow）可能导致（ ）',
    options: [
      '破坏相邻内存数据，程序行为异常甚至 HardFault',
      '自动降低任务优先级',
      '系统自动扩大栈',
      '只是打印警告，无影响'
    ],
    answer: 'A',
    explanation: '栈溢出会覆盖相邻内存（其他变量/TCB），通常表现为莫名崩溃。应开启 configCHECK_FOR_STACK_OVERFLOW 检测，并合理评估栈大小。'
  },
  {
    id: 'rtos-task-16',
    category: 'FreeRTOS 任务与调度',
    type: 'single',
    question: '任务进入阻塞态（Blocked）的原因不包括（ ）',
    options: ['调用 vTaskDelay 延时', '等待队列/信号量', '等待事件组', '调用 vTaskSuspend 挂起自身'],
    answer: 'D',
    explanation: 'vTaskDelay、等待队列/信号量/事件组/任务通知会产生阻塞态；而 vTaskSuspend 是把任务放入挂起态（Suspended），两者不同——挂起任务只能用 vTaskResume 恢复。'
  },
  {
    id: 'rtos-task-17',
    category: 'FreeRTOS 任务与调度',
    type: 'single',
    question: '空闲任务钩子函数（Idle Hook）vApplicationIdleHook 在何时被调用（ ）',
    options: [
      '空闲任务每次运行时（即没有其他任务就绪时）',
      '系统启动时',
      '任务切换时',
      '定时器中断里'
    ],
    answer: 'A',
    explanation: '空闲任务钩子在空闲任务循环中被反复调用，常用于低功耗处理；需在 FreeRTOSConfig.h 中把 configUSE_IDLE_HOOK 设为 1 才生效。'
  },
  {
    id: 'rtos-task-18',
    category: 'FreeRTOS 任务与调度',
    type: 'judge',
    question: 'configUSE_PREEMPTION 置 1 表示使用抢占式调度，高优先级任务就绪会立即抢占低优先级任务。',
    answer: '对',
    explanation: '抢占式调度：一旦高优先级任务就绪就立即打断当前低优先级任务运行；若为 0 则只有当前任务主动让出（阻塞/延时）才切换。'
  },
  {
    id: 'rtos-task-19',
    category: 'FreeRTOS 任务与调度',
    type: 'single',
    question: '在抢占式调度下，一个高优先级任务永远不阻塞，则（ ）',
    options: [
      '低优先级任务可能永远得不到 CPU（饿死）',
      '系统自动均衡分配',
      '低优先级任务也能照常运行',
      '调度器会降低高优先级任务的优先级'
    ],
    answer: 'A',
    explanation: '抢占式调度总运行最高优先级就绪任务，高优先级任务死循环不阻塞时低优先级任务被饿死，这是典型的 RTOS 使用错误。'
  },
  {
    id: 'rtos-task-20',
    category: 'FreeRTOS 任务与调度',
    type: 'blank',
    question: '删除任务的 API 是 vTaskDelete，任务删除自身时参数传入 ___（填 NULL 或句柄）。',
    answer: ['null'],
    explanation: 'vTaskDelete(NULL) 或 vTaskDelete(xTaskGetCurrentTaskHandle()) 删除当前任务；删除其他任务则传其句柄。'
  },
  {
    id: 'rtos-task-21',
    category: 'FreeRTOS 任务与调度',
    type: 'single',
    question: 'xTaskCreate 创建任务失败（返回 pdFAIL）最常见的原因是（ ）',
    options: [
      '堆内存不足（configTOTAL_HEAP_SIZE 太小或栈太大）',
      '任务函数写错了',
      '优先级设置超过 255',
      '调度器未启动'
    ],
    answer: 'A',
    explanation: '任务 TCB 和栈都要从 FreeRTOS 堆分配，堆不足（TOTAL_HEAP_SIZE 太小/任务栈过大/任务太多）是最常见失败原因。'
  },
  {
    id: 'rtos-task-22',
    category: 'FreeRTOS 任务与调度',
    type: 'judge',
    question: 'xTaskCreate 既可以在 vTaskStartScheduler 之前调用，也可以在其他任务内调用。',
    answer: '对',
    explanation: '任务可以在调度器启动前创建，也可以在任意任务运行中创建（动态创建），这正是动态内存管理的便利之处。'
  },
  {
    id: 'rtos-task-23',
    category: 'FreeRTOS 任务与调度',
    type: 'single',
    question: '调用 vTaskStartScheduler 之后，main 函数（ ）',
    options: [
      '不再继续执行（除非调度器启动失败返回）',
      '继续执行到 return',
      '等待 1 秒后继续',
      '会再次调用 main'
    ],
    answer: 'A',
    explanation: 'vTaskStartScheduler 成功启动调度器后由空闲任务接管，不会返回；若返回说明堆内存不足以创建空闲任务。'
  },
  {
    id: 'rtos-task-24',
    category: 'FreeRTOS 任务与调度',
    type: 'judge',
    question: '任务函数的参数 pvParameters 在不需要时可以传 NULL。',
    answer: '对',
    explanation: 'pvParameters 是任务启动时传入的指针参数，不需要时传 NULL 即可；需要时传结构体指针实现多任务复用同一函数。'
  },
  {
    id: 'rtos-task-25',
    category: 'FreeRTOS 任务与调度',
    type: 'single',
    question: 'FreeRTOS 中空闲任务的优先级是（ ）',
    options: ['0（最低）', '最高', '和用户任务一样', '可配置为任意值'],
    answer: 'A',
    explanation: '空闲任务优先级为 0，是系统最低优先级，保证其他任务优先运行；空闲任务仅在所有任务阻塞/挂起时运行。'
  },
  {
    id: 'rtos-task-26',
    category: 'FreeRTOS 任务与调度',
    type: 'single',
    question: 'configMAX_PRIORITIES 配置项（ ）',
    options: [
      '决定系统最多支持多少个优先级数值（影响就绪列表内存）',
      '决定任务最大栈大小',
      '决定 tick 频率',
      '决定堆大小'
    ],
    answer: 'A',
    explanation: 'configMAX_PRIORITIES 定义优先级数量（0~N-1），FreeRTOS 为每个优先级维护一个就绪链表，值越大内存占用越多，够用即可。'
  },
  {
    id: 'rtos-task-27',
    category: 'FreeRTOS 任务与调度',
    type: 'single',
    question: '多个同优先级任务都就绪且时间片关闭时（ ）',
    options: [
      '其中一个任务可能长时间占用 CPU（不轮转）',
      '系统自动轮转',
      '调度器报错',
      '所有任务都运行'
    ],
    answer: 'A',
    explanation: 'configUSE_TIME_SLICING=0 时同优先级任务之间不自动轮转，直到当前任务阻塞/挂起才切换，低效任务可能独占 CPU。'
  },
  {
    id: 'rtos-task-28',
    category: 'FreeRTOS 任务与调度',
    type: 'judge',
    question: '任务可以在阻塞等待时被更高优先级的任务抢占，抢占结束后继续等待。',
    answer: '对',
    explanation: '任务阻塞时让出 CPU，高优先级任务先运行；当被等待的事件到来且该任务就绪后，会按优先级重新参与调度。'
  },
  {
    id: 'rtos-task-29',
    category: 'FreeRTOS 任务与调度',
    type: 'single',
    question: '关于任务的"运行时间统计"，FreeRTOS 通过（ ）',
    options: [
      '系统滴答计数值（需要 configGENERATE_RUN_TIME_STATS 等配置）',
      '外部秒表',
      '定时器中断次数固定',
      '无法实现'
    ],
    answer: 'A',
    explanation: '启用运行时间统计需配置 configGENERATE_RUN_TIME_STATS 并提供高频时钟源，可查看各任务 CPU 占用率，用于性能分析。'
  },
  {
    id: 'rtos-task-30',
    category: 'FreeRTOS 任务与调度',
    type: 'judge',
    question: '两个任务通过全局变量交换数据时，如果读写不是原子的，可能出现数据不一致（竞争）。',
    answer: '对',
    explanation: '多任务并发访问共享全局变量需要同步手段（互斥量/临界区/原子操作），否则可能读到"半个"更新或中间状态。'
  },

  // ============ FreeRTOS 同步与通信（30 题） ============
  {
    id: 'rtos-sync-01',
    category: 'FreeRTOS 同步与通信',
    type: 'single',
    question: '互斥量（Mutex）与二值信号量（Binary Semaphore）的关键区别是（ ）',
    options: [
      '互斥量具有优先级继承机制，且要求"谁持有谁释放"，适合保护共享资源',
      '互斥量只能用于中断服务函数',
      '二值信号量保护共享资源比互斥量更安全',
      '两者没有任何区别'
    ],
    answer: 'A',
    explanation: '互斥量内置优先级继承（缓解优先级反转）并记录持有者，只能由持有者释放，适合保护共享资源；二值信号量本质是事件/资源通知，任何任务/ISR 都可 give/take。'
  },
  {
    id: 'rtos-sync-02',
    category: 'FreeRTOS 同步与通信',
    type: 'single',
    question: '在中断服务函数中向队列发送数据，应使用（ ）',
    options: [
      'xQueueSendToBackFromISR',
      'xQueueSend（普通版即可）',
      'xQueueReceive',
      'vQueueSendToBack'
    ],
    answer: 'A',
    explanation: 'ISR 中必须使用带 FromISR 后缀的 API（如 xQueueSendToBackFromISR、xQueueSendFromISR），并传入 pxHigherPriorityTaskWoken；若其被置为 pdTRUE，ISR 退出前需调用 portYIELD_FROM_ISR 触发任务切换。'
  },
  {
    id: 'rtos-sync-03',
    category: 'FreeRTOS 同步与通信',
    type: 'single',
    question: '关于事件组（Event Group）与队列，下列说法正确的是（ ）',
    options: [
      '事件组用二进制位表示事件，可等待"任一"或"全部"事件；队列用于按顺序传输数据',
      '事件组可以传输任意大小的数据',
      '队列中只能存放一个数据项',
      '事件组中的数据发送后一定不丢失'
    ],
    answer: 'A',
    explanation: '事件组（EventBits_t，最多 24/32 位）的每一位代表一个事件，xEventGroupWaitBits 可等待"任意一位"或"全部位"置位；队列按 FIFO 顺序传递数据项（复制进/复制出）。'
  },
  {
    id: 'rtos-sync-04',
    category: 'FreeRTOS 同步与通信',
    type: 'judge',
    question: '在 ISR 中调用 xSemaphoreGiveFromISR 后，若参数 pxHigherPriorityTaskWoken 被置为 pdTRUE，应在中断退出前调用 portYIELD_FROM_ISR(pxHigherPriorityTaskWoken) 触发任务切换。',
    answer: '对',
    explanation: '这是 FreeRTOS 在 ISR 中使用信号量的标准流程：give 唤醒阻塞的高优先级任务后，通过 portYIELD_FROM_ISR 主动切换，让该任务尽快运行。'
  },
  {
    id: 'rtos-sync-05',
    category: 'FreeRTOS 同步与通信',
    type: 'blank',
    question: '创建二值信号量用 xSemaphoreCreateBinary，等待（获取）信号量的 API 是 ___（填函数名）。',
    answer: ['xsemaphoretake', 'xSemaphoreTake'],
    explanation: 'xSemaphoreTake(信号量句柄, 阻塞时间)：获取成功返回 pdPASS，超时返回 pdFAIL。释放信号量用 xSemaphoreGive。'
  },
  {
    id: 'rtos-sync-06',
    category: 'FreeRTOS 同步与通信',
    type: 'program',
    question: '阅读下列代码，指出其中最主要的问题：',
    code: `SemaphoreHandle_t sem;
uint32_t counter = 0;

void TimerISR(void)                 // 定时器中断，每 1ms 进入一次
{
    counter++;
    if (counter % 100 == 0)
        xSemaphoreGive(sem);        // 每 100ms 释放一次信号量
}

void Task(void *pvParameters)
{
    for (;;)
    {
        xSemaphoreTake(sem, portMAX_DELAY);
        printf("tick\\n");
    }
}

int main(void)
{
    sem = xSemaphoreCreateBinary();
    xTaskCreate(Task, "T", 128, NULL, 2, NULL);
    vTaskStartScheduler();
}`,
    options: [
      '中断服务函数中调用了普通版 xSemaphoreGive，应使用 xSemaphoreGiveFromISR',
      '应该创建互斥量而不是二值信号量',
      '任务的优先级设置过高',
      'counter 变量没有使用 volatile 修饰'
    ],
    answer: 'A',
    explanation: '普通版 xSemaphoreGive 内部会使用临界区/可能引发阻塞，不允许在 ISR 中调用。ISR 中必须用 xSemaphoreGiveFromISR(sem, &pxHigherPriorityTaskWoken)，并在退出前按需 portYIELD_FROM_ISR。D 为干扰项：counter 仅在 ISR 中被修改，此处 volatile 非必需。'
  },
  {
    id: 'rtos-sync-07',
    category: 'FreeRTOS 同步与通信',
    type: 'single',
    question: 'xQueueCreate 的两个参数是（ ）',
    options: [
      '队列长度（可存几个数据项）和每个数据项的大小（字节）',
      '队列优先级和队列大小',
      '发送任务和接收任务',
      '缓冲区地址和长度'
    ],
    answer: 'A',
    explanation: 'xQueueCreate(uxQueueLength, uxItemSize)：队列可容纳的数据项个数 + 每个数据项字节数，内存按 长度×项大小 分配。'
  },
  {
    id: 'rtos-sync-08',
    category: 'FreeRTOS 同步与通信',
    type: 'single',
    question: 'xQueueSend 在队列已满时会（ ）',
    options: [
      '按第三个参数指定的时间阻塞等待，直到有空间或超时',
      '立即覆盖队首数据',
      '返回错误并永远丢失数据',
      '自动扩大队列'
    ],
    answer: 'A',
    explanation: 'xQueueSend(queue, item, xTicksToWait)：队列满时可阻塞等待指定 tick；传 0 立即返回，传 portMAX_DELAY 永久等待（注意不能在有超时任务里用）。'
  },
  {
    id: 'rtos-sync-09',
    category: 'FreeRTOS 同步与通信',
    type: 'single',
    question: 'xQueueReceive 的作用是（ ）',
    options: [
      '从队首取出一个数据项（复制到接收缓冲区），移除该项',
      '查看队首但不移除',
      '向队尾插入数据',
      '清空队列'
    ],
    answer: 'A',
    explanation: 'xQueueReceive 从队首取出并删除数据；若只想查看不移除用 xQueuePeek。队列空时可按超时参数阻塞等待。'
  },
  {
    id: 'rtos-sync-10',
    category: 'FreeRTOS 同步与通信',
    type: 'single',
    question: '队列的数据传递方式是（ ）',
    options: [
      '复制传递：发送时把数据拷贝进队列，接收时拷贝出来',
      '引用传递：只传指针',
      '共享内存传递',
      '只能传单个字节'
    ],
    answer: 'A',
    explanation: 'FreeRTOS 队列按值复制（拷贝进/拷贝出），数据项大小由创建时指定；大数据可传指针（项大小设为指针大小）。'
  },
  {
    id: 'rtos-sync-11',
    category: 'FreeRTOS 同步与通信',
    type: 'judge',
    question: '互斥量具有优先级继承机制，可以缓解优先级反转问题。',
    answer: '对',
    explanation: '当高优先级任务等待互斥量而低优先级任务持有时，系统临时把持有者的优先级提升到等待者的级别，让持有者尽快释放，缩短高优先级任务被阻塞的时间。'
  },
  {
    id: 'rtos-sync-12',
    category: 'FreeRTOS 同步与通信',
    type: 'single',
    question: '二值信号量创建后，初始状态是（ ）',
    options: [
      '"空"（不可用），需要先 give 一次才能被 take 到',
      '"满"（直接可用）',
      '随机状态',
      '取决于创建参数'
    ],
    answer: 'A',
    explanation: 'xSemaphoreCreateBinary 创建的信号量初始为"空"，第一次 take 会阻塞（除非先 give）；若想初始可用可用 xSemaphoreCreateBinary 后 give 一次。'
  },
  {
    id: 'rtos-sync-13',
    category: 'FreeRTOS 同步与通信',
    type: 'single',
    question: '计数信号量（Counting Semaphore）xSemaphoreCreateCounting 适合（ ）',
    options: [
      '统计可用资源数量（如缓冲区个数、停车位），take 减少计数、give 增加计数',
      '保护单个共享资源',
      '传输大数据',
      '替代任务栈'
    ],
    answer: 'A',
    explanation: '计数信号量维护一个计数，创建时指定最大计数值和初始值；每次 take 计数减 1（计数为 0 时阻塞），每次 give 加 1。'
  },
  {
    id: 'rtos-sync-14',
    category: 'FreeRTOS 同步与通信',
    type: 'judge',
    question: '互斥量不能在中断服务函数中释放（xSemaphoreGiveFromISR 不能用于互斥量）。',
    answer: '对',
    explanation: '互斥量有持有者概念且涉及优先级继承，必须在任务上下文中由持有者释放；ISR 中同步用二值信号量/任务通知代替。'
  },
  {
    id: 'rtos-sync-15',
    category: 'FreeRTOS 同步与通信',
    type: 'single',
    question: 'xEventGroupWaitBits 用于（ ）',
    options: [
      '等待事件组中指定的一个或多个位被置位',
      '向事件组置位',
      '清除事件组',
      '创建事件组'
    ],
    answer: 'A',
    explanation: 'xEventGroupWaitBits(handle, bits, clearOnExit, waitAll, timeout)：waitAll=pdTRUE 等待所有指定位，=pdFALSE 等待任意一个即可返回。'
  },
  {
    id: 'rtos-sync-16',
    category: 'FreeRTOS 同步与通信',
    type: 'single',
    question: '向事件组置位使用的 API 是（ ）',
    options: ['xEventGroupSetBits', 'xSemaphoreGive', 'xQueueSend', 'vTaskNotifyGive'],
    answer: 'A',
    explanation: 'xEventGroupSetBits(事件组句柄, 位掩码) 在任务中置位；ISR 中用 xEventGroupSetBitsFromISR。'
  },
  {
    id: 'rtos-sync-17',
    category: 'FreeRTOS 同步与通信',
    type: 'judge',
    question: '任务通知（Task Notification）比信号量/事件组更轻量，且不占用堆内存。',
    answer: '对',
    explanation: '任务通知直接写在任务 TCB 内部（每位任务都有），无创建开销、速度最快，适合简单的事件通知/计数；但一个任务同一时刻只能被一个通知源有效通知（无队列场景限制）。'
  },
  {
    id: 'rtos-sync-18',
    category: 'FreeRTOS 同步与通信',
    type: 'single',
    question: '任务通知的值可以（ ）',
    options: [
      '作为计数累加（xTaskNotifyGive 每次 +1），也可带 32 位数值发送（xTaskNotify）',
      '只能存 1 位',
      '只能存指针',
      '只能减不能加'
    ],
    answer: 'A',
    explanation: '任务通知可作计数（通知值+1，ulTaskNotifyTake 消耗）或带 32 位值发送（xTaskNotify 的 eAction 控制更新方式），也可设置/覆盖等。'
  },
  {
    id: 'rtos-sync-19',
    category: 'FreeRTOS 同步与通信',
    type: 'judge',
    question: '在 ISR 中唤醒任务可以使用 xTaskNotifyGiveFromISR，并在退出前调用 portYIELD_FROM_ISR。',
    answer: '对',
    explanation: 'ISR 中通知任务用 xTaskNotifyGiveFromISR/xTaskNotifyFromISR，通过 pxHigherPriorityTaskWoken 参数配合 portYIELD_FROM_ISR 完成切换。'
  },
  {
    id: 'rtos-sync-20',
    category: 'FreeRTOS 同步与通信',
    type: 'single',
    question: '队列项的大小设置过大时，需要注意（ ）',
    options: [
      '每次发送/接收都会复制整项数据，内存和拷贝开销大',
      '没有影响',
      '队列会自动压缩',
      '只能放一个项'
    ],
    answer: 'A',
    explanation: '队列按值复制，项越大占用堆内存越多、拷贝耗时越长；大数据应传指针（项大小=指针大小）。'
  },
  {
    id: 'rtos-sync-21',
    category: 'FreeRTOS 同步与通信',
    type: 'single',
    question: 'xSemaphoreTake 的超时参数设为 portMAX_DELAY 表示（ ）',
    options: [
      '无限期等待直到获取到信号量',
      '立即超时返回',
      '等待 1 秒',
      '参数非法'
    ],
    answer: 'A',
    explanation: 'portMAX_DELAY 表示永久阻塞等待（须开启 configUSE_16_BIT_TICKS 为 0 或时长足够），常用于任务等待事件。'
  },
  {
    id: 'rtos-sync-22',
    category: 'FreeRTOS 同步与通信',
    type: 'single',
    question: '多个任务同时等待同一个队列时，数据到来后（ ）',
    options: [
      '最高优先级的等待任务先被唤醒',
      '最后等待的任务先',
      '随机唤醒',
      '所有任务都被唤醒'
    ],
    answer: 'A',
    explanation: 'FreeRTOS 按优先级唤醒等待同一队列的任务（同优先级按等待时间），这与"先到先得"不同。'
  },
  {
    id: 'rtos-sync-23',
    category: 'FreeRTOS 同步与通信',
    type: 'single',
    question: 'xQueueOverwrite 的行为是（ ）',
    options: [
      '队列满时覆盖队尾（最后一个）数据，写入立即成功',
      '队列满时返回错误',
      '清空队列再写入',
      '只读不写'
    ],
    answer: 'A',
    explanation: 'xQueueOverwrite 不管队列是否满都写入并覆盖最后一项（队列长度需为 1 时最常用），适合"只保留最新状态"的场景（如替代信号量）。'
  },
  {
    id: 'rtos-sync-24',
    category: 'FreeRTOS 同步与通信',
    type: 'judge',
    question: '互斥量获取后必须由获取它的同一个任务释放，否则行为未定义。',
    answer: '对',
    explanation: '互斥量记录持有者，只有持有者能 vSemaphoreGive；其它任务释放会失败/未定义，这保证了互斥量保护资源的语义。'
  },
  {
    id: 'rtos-sync-25',
    category: 'FreeRTOS 同步与通信',
    type: 'single',
    question: '递归互斥量（Recursive Mutex）的特点是（ ）',
    options: [
      '同一个任务可以多次获取（嵌套），获取多少次就要释放多少次',
      '任何任务都能多次获取',
      '不能在任务中使用',
      '比普通互斥量慢但更安全'
    ],
    answer: 'A',
    explanation: '递归互斥量允许持有者重复获取（如递归函数内多次加锁），内部记录获取次数，需要同样次数的释放才会真正解锁。'
  },
  {
    id: 'rtos-sync-26',
    category: 'FreeRTOS 同步与通信',
    type: 'blank',
    question: '创建互斥量的 API 是 ___（填函数名）。',
    answer: ['xsemaphorecreatemutex', 'xSemaphoreCreateMutex'],
    explanation: 'xSemaphoreCreateMutex() 返回互斥量句柄（带优先级继承）；递归版本为 xSemaphoreCreateRecursiveMutex。'
  },
  {
    id: 'rtos-sync-27',
    category: 'FreeRTOS 同步与通信',
    type: 'single',
    question: '事件组的位数上限是（ ）',
    options: ['24 位（8 位用于控制）', '8 位', '64 位', '16 位'],
    answer: 'A',
    explanation: 'EventBits_t 为 32 位，其中高 8 位保留给内核控制，用户最多可用低 24 位表示事件；16 位 tick 时最多 8 位。'
  },
  {
    id: 'rtos-sync-28',
    category: 'FreeRTOS 同步与通信',
    type: 'judge',
    question: '使用互斥量保护共享资源时，临界区内不应调用任何可能阻塞的 API。',
    answer: '对',
    explanation: '持有互斥量时若再等另一个互斥量/队列，可能造成死锁或长时间阻塞；应尽量缩短持有时间，不在锁内做耗时/阻塞操作。'
  },
  {
    id: 'rtos-sync-29',
    category: 'FreeRTOS 同步与通信',
    type: 'program',
    question: '阅读下列代码，指出其中最主要的问题：',
    code: `// 两个任务都要修改共享计数器 counter 并打印
uint32_t counter = 0;

void TaskA(void *pvParameters)
{
    for (;;)
    {
        counter++;            // 读-改-写，非原子
        printf("A: %lu\\n", counter);
        vTaskDelay(pdMS_TO_TICKS(10));
    }
}

void TaskB(void *pvParameters)
{
    for (;;)
    {
        counter++;            // 与 TaskA 并发访问
        printf("B: %lu\\n", counter);
        vTaskDelay(pdMS_TO_TICKS(10));
    }
}`,
    options: [
      'counter 被两个任务并发"读-改-写"且无互斥保护，可能丢失更新或读到中间值',
      '任务优先级写反',
      'printf 不能使用',
      '代码没有问题'
    ],
    answer: 'A',
    explanation: 'counter++ 是"读-改-写"三步，两个任务并发执行可能互相覆盖（如 A 读 5，B 读 5，A 写 6，B 写 6，丢了 1 次）。应对 counter 加互斥量保护或使用原子操作/临界区。'
  },
  {
    id: 'rtos-sync-30',
    category: 'FreeRTOS 同步与通信',
    type: 'judge',
    question: 'xQueuePeek 可以查看队首数据但不会把数据从队列中移除。',
    answer: '对',
    explanation: 'xQueuePeek 复制队首数据到接收缓冲区，但不删除该项，适合"偷看"队首内容；队列空时可阻塞等待。'
  },

  // ============ FreeRTOS 内存与移植（16 题） ============
  {
    id: 'rtos-mem-01',
    category: 'FreeRTOS 内存与移植',
    type: 'single',
    question: 'FreeRTOS 提供 heap_1~heap_5 五种内存管理方案，其中官方推荐、释放时合并相邻空闲块、适合反复创建/删除任务的方案是（ ）',
    options: ['heap_1', 'heap_2', 'heap_3', 'heap_4'],
    answer: 'D',
    explanation: 'heap_1 只分配不释放；heap_2 可释放但不合并相邻空闲块（易碎片化）；heap_3 包装标准库 malloc/free（线程安全但时间不定）；heap_4 释放时把相邻空闲块合并成大块，抗碎片最好，官方推荐；heap_5 基于 heap_4 支持跨多段不连续内存。'
  },
  {
    id: 'rtos-mem-02',
    category: 'FreeRTOS 内存与移植',
    type: 'single',
    question: '在 Cortex-M3 上移植 FreeRTOS，系统节拍（Tick）中断通常由（ ）提供。',
    options: ['SysTick', 'TIM1', '外部中断 EXTI0', 'LSI 振荡器'],
    answer: 'A',
    explanation: 'FreeRTOS 的 Cortex-M 移植层默认使用内核自带 SysTick 产生节拍中断（频率由 configTICK_RATE_HZ 决定，通常 1000Hz）。上下文切换通过 PendSV 异常完成，启动第一个任务通过 SVC 异常完成。'
  },
  {
    id: 'rtos-mem-03',
    category: 'FreeRTOS 内存与移植',
    type: 'judge',
    question: 'FreeRTOS 的临界区保护 taskENTER_CRITICAL()/taskEXIT_CRITICAL() 本质是关闭全局中断，因此临界区内不能调用任何阻塞 API。',
    answer: '对',
    explanation: '进入临界区会屏蔽可屏蔽中断，临界区代码必须短小，且不能调用 vTaskDelay、xSemaphoreTake（带超时）等可能阻塞或触发任务切换的 API，否则系统会死锁。ISR 内应使用 taskENTER_CRITICAL_FROM_ISR()。'
  },
  {
    id: 'rtos-mem-04',
    category: 'FreeRTOS 内存与移植',
    type: 'blank',
    question: '要在 FreeRTOSConfig.h 中开启任务栈溢出检测，需将 configCHECK_FOR_STACK_OVERFLOW 设置为 ___（0、1 或 2 中选一个，填数字）。',
    answer: ['1', '2'],
    explanation: '=1：仅在任务切换时检查（开销小）；=2：更全面的检测（比较栈指针与上次记录值）；=0：关闭。检测到溢出会调用 vApplicationStackOverflowHook。'
  },
  {
    id: 'rtos-mem-05',
    category: 'FreeRTOS 内存与移植',
    type: 'single',
    question: 'configTOTAL_HEAP_SIZE 配置项的作用是（ ）',
    options: [
      '指定 FreeRTOS 动态内存堆的总大小（heap_1/2/4/5 使用）',
      '指定任务栈大小',
      '指定队列数量',
      '指定 Flash 大小'
    ],
    answer: 'A',
    explanation: 'TOTAL_HEAP_SIZE 定义静态数组 ucHeap[] 的大小，所有动态创建的任务/队列/信号量都从这块堆分配，堆太小会导致创建失败。'
  },
  {
    id: 'rtos-mem-06',
    category: 'FreeRTOS 内存与移植',
    type: 'judge',
    question: 'heap_2 支持释放内存，但释放后不会合并相邻空闲块，长时间反复分配释放会产生碎片。',
    answer: '对',
    explanation: 'heap_2 比 heap_1 多了 free，但相邻空闲块不合并，碎片化后可能分配失败；因此官方推荐默认使用 heap_4。'
  },
  {
    id: 'rtos-mem-07',
    category: 'FreeRTOS 内存与移植',
    type: 'single',
    question: 'heap_5 与 heap_4 的主要区别是（ ）',
    options: [
      'heap_5 支持把多段不连续的内存区域加入堆管理（通过 vPortDefineHeapRegions）',
      'heap_5 不支持释放',
      'heap_5 速度更快',
      '没有区别'
    ],
    answer: 'A',
    explanation: 'heap_5 基于 heap_4 的合并算法，额外支持多段不连续内存（如内部 SRAM + 外部 SDRAM），适合内存分散的芯片。'
  },
  {
    id: 'rtos-mem-08',
    category: 'FreeRTOS 内存与移植',
    type: 'judge',
    question: '开启栈溢出检测后，一旦检测到溢出，系统会调用 vApplicationStackOverflowHook 钩子函数。',
    answer: '对',
    explanation: '用户实现 vApplicationStackOverflowHook(TaskHandle_t, char*) 后，栈溢出时系统会调用它，可在此打点/复位/告警。'
  },
  {
    id: 'rtos-mem-09',
    category: 'FreeRTOS 内存与移植',
    type: 'single',
    question: 'configMINIMAL_STACK_SIZE 表示（ ）',
    options: [
      '空闲任务使用的最小栈大小（字），用户任务应大于它',
      '系统总栈大小',
      '最大任务栈',
      '中断栈大小'
    ],
    answer: 'A',
    explanation: '空闲任务栈按 configMINIMAL_STACK_SIZE 创建，也是给用户的参考最小值；用户任务栈要根据实际调用深度单独评估。'
  },
  {
    id: 'rtos-mem-10',
    category: 'FreeRTOS 内存与移植',
    type: 'blank',
    question: 'FreeRTOSConfig.h 中配置系统节拍频率（每 tick 的 Hz 数）的宏是 ___（填宏名，大写）。',
    answer: ['configtick_rate_hz', 'configTICK_RATE_HZ'],
    explanation: 'configTICK_RATE_HZ 定义每秒 tick 数，1000 即 1ms 一个 tick；它决定 vTaskDelay 等的时间精度。'
  },
  {
    id: 'rtos-mem-11',
    category: 'FreeRTOS 内存与移植',
    type: 'single',
    question: 'PendSV 异常在 FreeRTOS 中的作用是（ ）',
    options: [
      '执行上下文切换（保存/恢复任务现场），且优先级最低不会抢占其他中断',
      '产生系统节拍',
      '启动第一个任务',
      '处理栈溢出'
    ],
    answer: 'A',
    explanation: 'PendSV 被配置为最低优先级，任务切换被"挂起"到 PendSV 中执行，这样高优先级中断不会被打断，切换由中断返回时完成。'
  },
  {
    id: 'rtos-mem-12',
    category: 'FreeRTOS 内存与移植',
    type: 'judge',
    question: 'SVC 异常用于在调度器启动时切换到第一个任务（并切换特权级）。',
    answer: '对',
    explanation: 'vTaskStartScheduler 通过 SVC 触发启动第一个任务的流程，同时完成从非特权/特权模式的切换，是移植层标准机制。'
  },
  {
    id: 'rtos-mem-13',
    category: 'FreeRTOS 内存与移植',
    type: 'single',
    question: 'configUSE_IDLE_HOOK 置 1 后（ ）',
    options: [
      '需要用户提供 vApplicationIdleHook() 实现，空闲任务运行时会调用它',
      '系统自动运行钩子',
      '关闭空闲任务',
      '增加堆大小'
    ],
    answer: 'A',
    explanation: 'configUSE_IDLE_HOOK=1 时用户必须实现 vApplicationIdleHook()，空闲任务每次循环都会调用它（常用于低功耗）。'
  },
  {
    id: 'rtos-mem-14',
    category: 'FreeRTOS 内存与移植',
    type: 'judge',
    question: '在任务中调用 taskENTER_CRITICAL() 进入临界区后，不需要任何保护就可以调用 vTaskDelay。',
    answer: '错',
    explanation: '临界区关闭了中断/调度，此时调用 vTaskDelay 等阻塞 API 会导致系统卡死（延时无法完成、调度无法发生），临界区内禁止阻塞。'
  },
  {
    id: 'rtos-mem-15',
    category: 'FreeRTOS 内存与移植',
    type: 'single',
    question: 'FreeRTOS 调度器挂起（vTaskSuspendAll）与临界区（taskENTER_CRITICAL）的区别是（ ）',
    options: [
      '挂起调度器不关中断，只是暂停任务切换，适合较长操作；临界区关中断，必须短小',
      '两者完全相同',
      '临界区不关中断',
      '挂起调度器会关闭中断'
    ],
    answer: 'A',
    explanation: 'vTaskSuspendAll 阻止任务切换但中断仍可响应（ISR 可用 FromISR API），适合稍长的保护段；taskENTER_CRITICAL 关全局中断，只适合极短操作。'
  },
  {
    id: 'rtos-mem-16',
    category: 'FreeRTOS 内存与移植',
    type: 'judge',
    question: 'FreeRTOS 移植到不同 Cortex-M 型号时，通常只需调整 FreeRTOSConfig.h 和对应的 port 文件，应用代码基本不变。',
    answer: '对',
    explanation: 'FreeRTOS 按"内核 + 移植层 + 配置头文件"分层，更换芯片/编译器主要改 port 与 FreeRTOSConfig.h（如中断优先级、tick 频率、堆大小）。'
  }
];
