'use client'

import { Template } from '@/app/page'

interface TemplatesPanelProps {
  selectedType: string
  selectedTemplate: Template | null
  onTemplateSelect: (template: Template) => void
}

const templates: Record<string, Template[]> = {
  general: [
    {
      id: 'general-card',
      name: '通用卡片',
      type: 'general',
      preview: '一个简洁的通用分享卡片模板',
      properties: {
        title: '标题文本',
        description: '描述内容',
        backgroundColor: '#ffffff',
        textColor: '#333333'
      }
    },
    {
      id: 'general-banner',
      name: '横幅样式',
      type: 'general',
      preview: '横向展示的横幅模板',
      properties: {
        title: '横幅标题',
        subtitle: '副标题',
        backgroundColor: '#f8f9fa',
        textColor: '#212529'
      }
    }
  ],
  'text-code': [
    {
      id: 'mono-card',
      name: 'Mono 卡片',
      type: 'text-code',
      preview: '干净的书页风格文本卡片，支持作者与二维码',
      properties: {
        title: 'Mono Card turns anything to shareable magics, including You.',
        author: 'Author',
        imageUrl: '',
        showQRCode: false
      }
    },
    {
      id: 'code-snippet',
      name: '代码片段',
      type: 'text-code',
      preview: '用于分享代码的模板',
      properties: {
        title: '代码标题',
        code: 'console.log("Hello World");',
        language: 'javascript',
        theme: 'dark'
      }
    },
    {
      id: 'text-quote',
      name: '文字引用',
      type: 'text-code',
      preview: '优雅的文字引用模板',
      properties: {
        quote: '这是一段引用文字',
        author: '作者名称',
        backgroundColor: '#f8f9fa',
        textColor: '#495057'
      }
    }
  ],
  image: [
    {
      id: 'image-showcase',
      name: '图片展示',
      type: 'image',
      preview: '单张图片展示模板',
      properties: {
        imageUrl: '/placeholder-image.jpg',
        title: '图片标题',
        description: '图片描述',
        borderRadius: '8px'
      }
    },
    {
      id: 'image-gallery',
      name: '图片画廊',
      type: 'image',
      preview: '多张图片展示模板',
      properties: {
        images: ['/placeholder-1.jpg', '/placeholder-2.jpg'],
        title: '画廊标题',
        layout: 'grid'
      }
    }
  ],
  'audio-video': [
    {
      id: 'video-player',
      name: '视频播放器',
      type: 'audio-video',
      preview: '视频分享模板',
      properties: {
        videoUrl: '/placeholder-video.mp4',
        title: '视频标题',
        description: '视频描述',
        autoplay: false
      }
    },
    {
      id: 'audio-player',
      name: '音频播放器',
      type: 'audio-video',
      preview: '音频分享模板',
      properties: {
        audioUrl: '/placeholder-audio.mp3',
        title: '音频标题',
        artist: '艺术家',
        cover: '/placeholder-cover.jpg'
      }
    }
  ],
  'social-media': [
    {
      id: 'social-post',
      name: '社交动态',
      type: 'social-media',
      preview: '社交媒体风格的分享模板',
      properties: {
        username: '用户名',
        avatar: '/placeholder-avatar.jpg',
        content: '这是一条社交动态内容',
        timestamp: new Date().toISOString()
      }
    }
  ],
  information: [
    {
      id: 'info-card',
      name: '信息卡片',
      type: 'information',
      preview: '信息展示卡片模板',
      properties: {
        title: '信息标题',
        items: ['信息项目1', '信息项目2', '信息项目3'],
        icon: 'ℹ️',
        backgroundColor: '#e3f2fd'
      }
    }
  ]
}

export default function TemplatesPanel({ selectedType, selectedTemplate, onTemplateSelect }: TemplatesPanelProps) {
	const currentTemplates = templates[selectedType] || []

	return (
		<div className="h-full flex flex-col cu-surface border-r">
			{/* Header */}
			<div className="p-4 border-b border-[color:var(--border)]">
				<h2 className="text-lg font-bold text-[color:var(--foreground)]">
					Templates
				</h2>
				<p className="text-sm text-[color:var(--muted-foreground)]">
					{currentTemplates.length} available
				</p>
			</div>
			
			{/* Templates List */}
			<div className="flex-1 overflow-y-auto">
				{currentTemplates.length > 0 ? (
					<div className="p-2 space-y-2">
						{currentTemplates.map((template) => (
							<button
								key={template.id}
								onClick={() => onTemplateSelect(template)}
								className={`w-full p-4 rounded-xl text-left transition-colors border ${selectedTemplate?.id === template.id ? 'bg-[color:var(--primary)] text-[color:var(--primary-foreground)] border-[color:var(--primary)] shadow-md' : 'cu-card cu-card-hover'}`}
							>
								<h3 className="font-medium">
									{template.name}
								</h3>
								<p className="text-sm opacity-80">
									{template.preview}
								</p>
							</button>
						))}
					</div>
				) : (
					<div className="flex items-center justify-center h-full text-center p-4 text-[color:var(--muted-foreground)]">
						<p>No templates available for this type.</p>
					</div>
				)}
			</div>
		</div>
	)
}