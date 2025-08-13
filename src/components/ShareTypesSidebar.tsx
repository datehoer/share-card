'use client'

import { ShareType } from '@/app/page'

interface ShareTypesSidebarProps {
  selectedType: string
  onTypeSelect: (type: string) => void
}

const shareTypes: ShareType[] = [
  { id: 'general', name: '通用', icon: '📋' },
  { id: 'text-code', name: '文字/代码', icon: '📝' },
  { id: 'image', name: '图片', icon: '🖼️' },
  { id: 'audio-video', name: '音视频', icon: '🎵' },
  { id: 'social-media', name: '社交媒体', icon: '📱' },
  { id: 'information', name: '信息', icon: 'ℹ️' },
]

export default function ShareTypesSidebar({ selectedType, onTypeSelect }: ShareTypesSidebarProps) {
	return (
		<div className="h-full flex flex-col bg-[var(--secondary)] border-r border-[color:var(--border)]">
			{/* Desktop Layout - Vertical */}
			<div className="hidden lg:flex flex-col items-center space-y-4 p-4">
				{/* Logo/Header */}
				<div className="w-12 h-12 bg-[color:var(--primary)] rounded-xl flex items-center justify-center mb-6">
					<span className="text-xl font-bold text-[color:var(--primary-foreground)]">S</span>
				</div>
				
				{shareTypes.map((type) => (
					<button
						key={type.id}
						onClick={() => onTypeSelect(type.id)}
						title={type.name}
						aria-label={type.name}
						className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${selectedType === type.id ? 'bg-[color:var(--primary)] text-[color:var(--primary-foreground)] shadow-sm' : 'cu-card cu-card-hover'}`}
					>
						<span className="text-xl">{type.icon}</span>
					</button>
				))}
				
				{/* Settings/Help button */}
				<div className="mt-auto">
					<button className="w-12 h-12 cu-card text-[color:var(--muted-foreground)] cu-card-hover">
						<span className="text-xl">⚙️</span>
					</button>
				</div>
			</div>

			{/* Mobile Layout - Horizontal */}
			<div className="lg:hidden flex space-x-2 p-2 overflow-x-auto border-t border-[color:var(--border)] cu-surface">
				{shareTypes.map((type) => (
					<button
						key={type.id}
						onClick={() => onTypeSelect(type.id)}
						className={`flex flex-col items-center p-2 rounded-xl min-w-[60px] transition-colors ${selectedType === type.id ? 'bg-[color:var(--primary)] text-[color:var(--primary-foreground)]' : 'cu-card cu-card-hover'}`}
					>
						<span className="text-xl mb-1">{type.icon}</span>
						<span className="text-xs font-medium">{type.name}</span>
					</button>
				))}
			</div>
		</div>
	)
}