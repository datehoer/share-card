'use client'

/* eslint-disable @typescript-eslint/no-explicit-any */

import { Template } from '@/app/page'

interface PreviewPanelProps {
  template: Template | null
  properties: Record<string, any>
}

export default function PreviewPanel({ template, properties }: PreviewPanelProps) {
	if (!template) {
		return (
			<div className="h-full flex items-center justify-center bg-[var(--secondary)]">
				<div className="text-center p-12 max-w-md">
					<div className="relative mb-8">
						<div className="w-32 h-32 cu-card rounded-3xl flex items-center justify-center mx-auto">
							<span className="text-5xl relative z-10">👀</span>
						</div>
					</div>
					<h3 className="text-xl font-bold text-[color:var(--foreground)] mb-3">
						选择模板，实时预览
					</h3>
					<p className="text-sm text-[color:var(--muted-foreground)] leading-relaxed">
						从左侧选择分享类型和模板，即可在此看到预览
					</p>
				</div>
			</div>
		)
	}

	const mergedProps = { ...template.properties, ...properties }

	const renderTemplate = () => {
		switch (template.id) {
			case 'general-card':
				return (
					<div className="relative">
						<div
							className="relative w-full max-w-lg mx-auto rounded-2xl shadow-sm p-6 cu-card"
							style={{
								backgroundColor: mergedProps.backgroundColor || undefined,
							}}
						>
							<h2 className="text-2xl font-bold mb-4" style={{ color: mergedProps.textColor || 'var(--foreground)' }}>
								{mergedProps.title}
							</h2>
							<p className="text-base" style={{ color: mergedProps.textColor ? mergedProps.textColor.replace('000000', '6b7280') : 'var(--muted-foreground)' }}>
								{mergedProps.description}
							</p>
						</div>
					</div>
				)

			case 'general-banner':
				return (
					<div className="relative">
						<div
							className="relative w-full max-w-4xl rounded-2xl shadow-sm p-8 text-center cu-card"
							style={{
								backgroundColor: mergedProps.backgroundColor || undefined,
							}}
						>
							<h1 className="text-3xl font-bold mb-4" style={{ color: mergedProps.textColor || 'var(--foreground)' }}>
								{mergedProps.title}
							</h1>
							<p className="text-xl" style={{ color: mergedProps.textColor ? mergedProps.textColor.replace('000000', '6b7280') : 'var(--muted-foreground)' }}>
								{mergedProps.subtitle}
							</p>
						</div>
					</div>
				)

			case 'code-snippet':
				return (
					<div className="w-full max-w-2xl mx-auto">
						<div className="flex items-center justify-between mb-4 px-2">
							<h3 className="text-lg font-bold text-[color:var(--foreground)] flex items-center gap-2">
								{mergedProps.title}
							</h3>
							<div className="flex items-center gap-2">
								<span className="px-3 py-1 cu-pill text-[color:var(--muted-foreground)] text-sm font-medium">
									{mergedProps.language}
								</span>
							</div>
						</div>
						<div className={`relative rounded-xl overflow-hidden font-mono text-sm shadow-sm border border-[color:var(--border)] ${mergedProps.theme === 'dark' ? 'bg-black text-green-400' : 'bg-white/90 text-[color:var(--foreground)] backdrop-blur-md'}`}>
							<div className={`flex items-center px-4 py-2 border-b border-[color:var(--border)] ${mergedProps.theme === 'dark' ? 'bg-gray-900 text-gray-400' : 'cu-surface text-[color:var(--muted-foreground)]'}`}>
								<div className="flex gap-1.5">
									<div className="w-2.5 h-2.5 bg-red-500 rounded-full"></div>
									<div className="w-2.5 h-2.5 bg-yellow-500 rounded-full"></div>
									<div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div>
								</div>
								<div className="ml-4 text-xs">
									{mergedProps.language}.js
								</div>
							</div>
							<pre className="p-4 whitespace-pre-wrap text-sm">
								{mergedProps.code}
							</pre>
						</div>
					</div>
				)

			case 'text-quote':
				return (
					<div className="relative">
						<div
							className="relative w-full max-w-2xl mx-auto rounded-2xl shadow-sm p-6 border-l-4 border-[color:var(--primary)] cu-card"
							style={{
								backgroundColor: mergedProps.backgroundColor || undefined,
							}}
						>
							<blockquote className="text-xl italic mb-4" style={{ color: mergedProps.textColor || 'var(--foreground)' }}>
								{mergedProps.quote}
							</blockquote>
							<cite className="text-base font-medium block text-right" style={{ color: mergedProps.textColor || 'var(--foreground)' }}>
								- {mergedProps.author}
							</cite>
						</div>
					</div>
				)

			case 'image-showcase':
				return (
					<div className="w-full max-w-lg mx-auto text-center">
						<div className="relative mb-4">
							<div
								className="relative w-full h-64 bg-white/60 rounded-2xl flex items-center justify-center shadow-sm border border-[color:var(--border)] overflow-hidden backdrop-blur-md"
								style={{ borderRadius: mergedProps.borderRadius ? `${mergedProps.borderRadius}px` : '16px' }}
							>
								{mergedProps.imageUrl ? (
									<img
										src={mergedProps.imageUrl}
										alt={mergedProps.title || 'Image'}
										className="w-full h-full object-cover"
									/>
								) : (
									<span className="text-[color:var(--muted-foreground)] text-lg">No Image</span>
								)}
							</div>
						</div>
						<h3 className="text-xl font-bold text-[color:var(--foreground)] mb-2">
							{mergedProps.title}
						</h3>
						<p className="text-[color:var(--muted-foreground)]">
							{mergedProps.description}
						</p>
					</div>
				)

			case 'image-gallery':
				return (
					<div className="w-full max-w-2xl mx-auto">
						<h3 className="text-xl font-bold text-[color:var(--foreground)] mb-4 text-center">
							{mergedProps.title}
						</h3>
						<div className="grid grid-cols-2 gap-4">
							{(mergedProps.images || []).map((img: string, index: number) => (
								<div key={index} className="relative">
									<div className="relative h-40 cu-card overflow-hidden">
										{img && img.trim() !== '' && img !== '新项目' ? (
											<img
												src={img}
												alt={`Image ${index + 1}`}
												className="w-full h-full object-cover"
											/>
										) : (
											<span className="text-[color:var(--muted-foreground)]">Image {index + 1}</span>
										)}
									</div>
								</div>
							))}
						</div>
					</div>
				)

			case 'video-player':
				return (
					<div className="w-full max-w-2xl mx-auto text-center">
						<div className="relative mb-4">
							<div className="relative w-full aspect-video bg-black rounded-2xl flex items-center justify-center shadow-sm border border-[color:var(--border)]">
								<span className="text-white text-lg">Video Player: {mergedProps.videoUrl || 'No URL'}</span>
							</div>
						</div>
						<h3 className="text-xl font-bold text-[color:var(--foreground)] mb-2">
							{mergedProps.title}
						</h3>
						<p className="text-[color:var(--muted-foreground)]">
							{mergedProps.description}
						</p>
					</div>
				)

			case 'audio-player':
				return (
					<div className="w-full max-w-md mx-auto">
						<div className="relative cu-card p-4">
							<div className="flex items-center mb-4">
								<div className="w-16 h-16 bg-white/70 rounded-xl flex items-center justify-center mr-4 border border-[color:var(--border)]">
									{mergedProps.cover ? (
										<img src={mergedProps.cover} alt="cover" className="w-full h-full object-cover rounded-xl" />
									) : (
										<span className="text-2xl text-[color:var(--muted-foreground)]">🎵</span>
									)}
								</div>
								<div>
									<h3 className="text-lg font-bold text-[color:var(--foreground)]">
										{mergedProps.title}
									</h3>
									<p className="text-[color:var(--muted-foreground)]">{mergedProps.artist}</p>
								</div>
							</div>
							<div className="bg-[color:var(--muted)] rounded-full h-1.5 mb-2">
								<div className="bg-[color:var(--primary)] h-1.5 w-1/3 rounded-full"></div>
							</div>
							<div className="flex justify-between text-sm text-[color:var(--muted-foreground)] mb-4">
								<span>1:32</span>
								<span>3:45</span>
							</div>
							<div className="flex justify-center space-x-6">
								<button className="text-[color:var(--muted-foreground)]">⏮️</button>
								<button className="bg-[color:var(--primary)] text-[color:var(--primary-foreground)] rounded-full p-3">
									▶️
								</button>
								<button className="text-[color:var(--muted-foreground)]">⏭️</button>
							</div>
						</div>
					</div>
				)

			case 'social-post':
				return (
					<div className="w-full max-w-lg mx-auto">
						<div className="relative cu-card p-4">
							<div className="flex items-center mb-4">
								<div className="w-12 h-12 bg-white/70 rounded-full flex items-center justify-center mr-3 border border-[color:var(--border)]">
									{mergedProps.avatar ? (
										<img src={mergedProps.avatar} alt="avatar" className="w-full h-full object-cover rounded-full" />
									) : (
										<span className="text-xl text-[color:var(--muted-foreground)]">👤</span>
									)}
								</div>
								<div>
									<h4 className="font-bold text-[color:var(--foreground)]">
										{mergedProps.username}
									</h4>
									<p className="text-sm text-[color:var(--muted-foreground)]">
										{new Date(mergedProps.timestamp).toLocaleString()}
									</p>
								</div>
							</div>
							<p className="text-[color:var(--foreground)] mb-4">
								{mergedProps.content}
							</p>
							<div className="flex space-x-6 text-[color:var(--muted-foreground)] border-t border-[color:var(--border)] pt-3">
								<button className="flex items-center gap-1">👍 Like</button>
								<button className="flex items-center gap-1">💬 Comment</button>
								<button className="flex items-center gap-1">🔄 Share</button>
							</div>
						</div>
					</div>
				)

			case 'info-card':
				return (
					<div className="relative">
						<div
							className="relative w-full max-w-lg mx-auto rounded-2xl shadow-sm p-6 cu-card"
							style={{ 
								backgroundColor: mergedProps.backgroundColor || undefined,
							}}
						>
							<div className="flex items-center mb-4">
								<span className="text-3xl mr-3">{mergedProps.icon}</span>
								<h3 className="text-xl font-bold text-[color:var(--foreground)]">
									{mergedProps.title}
								</h3>
							</div>
							<ul className="space-y-2">
								{(mergedProps.items || []).map((item: string, index: number) => (
									<li key={index} className="flex items-center">
										<div className="w-2 h-2 bg-[color:var(--primary)] rounded-full mr-3"></div>
										<span className="text-[color:var(--foreground)]">{item}</span>
									</li>
								))}
							</ul>
						</div>
					</div>
				)

			case 'mono-card':
				return (
					<div className="w-full max-w-6xl mx-auto font-serif">
						{/* Desktop Layout */}
						<div className="hidden md:flex items-start justify-center gap-8">
							<div className="relative cu-card p-8 max-w-md">
								<div className="text-[color:var(--muted-foreground)] text-sm mb-4 uppercase">
									Featured Article
								</div>
								<div className="text-[color:var(--foreground)] text-xl mb-4">
									{mergedProps.title}
								</div>
								<div className="flex items-center gap-3 text-[color:var(--muted-foreground)]">
									<div className="w-8 h-8 rounded-full bg-white/70 flex items-center justify-center border border-[color:var(--border)]">
										✒️
									</div>
									<div>
										<div className="font-medium text-[color:var(--foreground)]">{mergedProps.author || 'Author'}</div>
										<div className="text-sm text-[color:var(--muted-foreground)]">Published today</div>
									</div>
								</div>
							</div>

							<div className="relative w-64">
								<div className="rounded-2xl shadow-sm border border-[color:var(--border)] bg-white/80 overflow-hidden backdrop-blur-md">
									<div className="relative">
										{mergedProps.imageUrl ? (
											<img src={mergedProps.imageUrl} alt="featured" className="w-full h-48 object-cover" />
										) : (
											<div className="w-full h-48 bg-white/60 flex items-center justify-center text-[color:var(--muted-foreground)]">
												📷
											</div>
										)}
									</div>
									<div className="p-4">
										<div className="flex items-center justify-between">
											<div className="text-[color:var(--muted-foreground)] font-medium">Scan to Share</div>
											<div className="w-8 h-8 bg-[color:var(--primary)] rounded-md flex items-center justify-center text-[color:var(--primary-foreground)]">
												📱
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>

						{/* Mobile Layout */}
						<div className="md:hidden space-y-6 p-4">
							<div className="relative cu-card p-6">
								<div className="text-[color:var(--muted-foreground)] text-xs mb-3 uppercase">
									Featured
								</div>
								<div className="text-[color:var(--foreground)] text-lg mb-3">
									{mergedProps.title}
								</div>
								<div className="flex items-center gap-3 text-[color:var(--muted-foreground)]">
									<div className="w-7 h-7 rounded-full bg-white/70 flex items-center justify-center border border-[color:var(--border)]">
										✒️
									</div>
									<div>
										<div className="font-medium text-[color:var(--foreground)]">{mergedProps.author || 'Author'}</div>
										<div className="text-xs text-[color:var(--muted-foreground)]">Today</div>
									</div>
								</div>
							</div>

							<div className="relative">
								<div className="rounded-2xl shadow-sm border border-[color:var(--border)] bg-white/80 overflow-hidden backdrop-blur-md">
									<div className="relative">
										{mergedProps.imageUrl ? (
											<img src={mergedProps.imageUrl} alt="featured" className="w-full h-40 object-cover" />
										) : (
											<div className="w-full h-40 bg-white/60 flex items-center justify-center text-[color:var(--muted-foreground)]">
												📷
											</div>
										)}
									</div>
									<div className="p-3">
										<div className="flex items-center justify-between">
											<div className="text-[color:var(--muted-foreground)] text-sm font-medium">Scan to Share</div>
											<div className="w-7 h-7 bg-[color:var(--primary)] rounded flex items-center justify-center text-[color:var(--primary-foreground)] text-sm">
												📱
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				)

			default:
				return (
					<div className="h-full flex items-center justify-center bg-[var(--secondary)]">
						<div className="text-center p-12">
							<div className="w-24 h-24 cu-card rounded-3xl flex items-center justify-center mx-auto mb-6">
								<span className="text-5xl text-[color:var(--muted-foreground)]">🤷‍♂️</span>
							</div>
							<p className="text-[color:var(--foreground)] font-semibold text-lg">未知的模板类型</p>
							<p className="text-[color:var(--muted-foreground)] text-sm mt-2">请选择其他模板</p>
						</div>
					</div>
				)
		}
	}

	return (
		<div className="h-full overflow-auto bg-[var(--secondary)]">
			<div className="p-6 sm:p-12 min-h-full flex items-center justify-center">
				{renderTemplate()}
			</div>
		</div>
	)
}