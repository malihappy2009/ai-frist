import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface DataItem {
  id: number
  name: string
  description: string
  category: string
  createTime: string
  status: 'active' | 'inactive' | 'pending'
}

export const useDataStore = defineStore('data', () => {
  // 状态
  const items = ref<DataItem[]>([
    {
      id: 1,
      name: '示例数据 1',
      description: '这是一个示例数据的描述',
      category: '工作',
      createTime: '2023-12-01 10:00:00',
      status: 'active'
    },
    {
      id: 2,
      name: '示例数据 2',
      description: '另一个示例数据',
      category: '个人',
      createTime: '2023-12-02 14:30:00',
      status: 'inactive'
    }
  ])

  const nextId = ref(3)
  const searchQuery = ref('')
  const selectedCategory = ref('')
  const selectedStatus = ref('')

  // 计算属性
  const filteredItems = computed(() => {
    return items.value.filter(item => {
      const matchesSearch = !searchQuery.value ||
        item.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.value.toLowerCase())

      const matchesCategory = !selectedCategory.value || item.category === selectedCategory.value
      const matchesStatus = !selectedStatus.value || item.status === selectedStatus.value

      return matchesSearch && matchesCategory && matchesStatus
    })
  })

  const categories = computed(() => {
    const cats = [...new Set(items.value.map(item => item.category))]
    return cats.filter(Boolean)
  })

  const activeCount = computed(() => {
    return items.value.filter(item => item.status === 'active').length
  })

  const inactiveCount = computed(() => {
    return items.value.filter(item => item.status === 'inactive').length
  })

  const pendingCount = computed(() => {
    return items.value.filter(item => item.status === 'pending').length
  })

  // 方法
  const addItem = (item: Omit<DataItem, 'id' | 'createTime'>) => {
    const newItem: DataItem = {
      ...item,
      id: nextId.value++,
      createTime: new Date().toLocaleString('zh-CN')
    }
    items.value.push(newItem)
  }

  const updateItem = (id: number, updates: Partial<DataItem>) => {
    const index = items.value.findIndex(item => item.id === id)
    if (index !== -1) {
      items.value[index] = { ...items.value[index], ...updates }
    }
  }

  const deleteItem = (id: number) => {
    const index = items.value.findIndex(item => item.id === id)
    if (index !== -1) {
      items.value.splice(index, 1)
    }
  }

  const toggleStatus = (id: number) => {
    const item = items.value.find(item => item.id === id)
    if (item) {
      const statusFlow: Record<string, DataItem['status']> = {
        'active': 'inactive',
        'inactive': 'pending',
        'pending': 'active'
      }
      item.status = statusFlow[item.status]
    }
  }

  const setSearchQuery = (query: string) => {
    searchQuery.value = query
  }

  const setSelectedCategory = (category: string) => {
    selectedCategory.value = category
  }

  const setSelectedStatus = (status: string) => {
    selectedStatus.value = status
  }

  const resetFilters = () => {
    searchQuery.value = ''
    selectedCategory.value = ''
    selectedStatus.value = ''
  }

  return {
    // 状态
    items,
    searchQuery,
    selectedCategory,
    selectedStatus,

    // 计算属性
    filteredItems,
    categories,
    activeCount,
    inactiveCount,
    pendingCount,

    // 方法
    addItem,
    updateItem,
    deleteItem,
    toggleStatus,
    setSearchQuery,
    setSelectedCategory,
    setSelectedStatus,
    resetFilters
  }
})