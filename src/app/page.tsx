'use client'

/* eslint-disable @typescript-eslint/no-explicit-any */

import { useState } from 'react'
import ShareTypesSidebar from '@/components/ShareTypesSidebar'
import TemplatesPanel from '@/components/TemplatesPanel'
import PreviewPanel from '@/components/PreviewPanel'
import PropertyPanel from '@/components/PropertyPanel'

export interface ShareType {
	id: string
	name: string
	icon: string
}

export interface Template {
	id: string
	name: string
	type: string
	preview: string
	properties: Record<string, any>
	propertyConfig?: Record<string, any>
}

export default function Home() {
	const [selectedType, setSelectedType] = useState<string>('general')
	const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null)
	const [templateProperties, setTemplateProperties] = useState<Record<string, any>>({})

	return (
		<div className="min-h-screen bg-[var(--background)]">
			{/* Desktop Layout */}
			<div className="hidden lg:flex h-screen">
				{/* Left Sidebar - Share Types */}
				<div className="w-16 cu-surface border-r flex-shrink-0">
					<ShareTypesSidebar
						selectedType={selectedType}
						onTypeSelect={setSelectedType}
					/>
				</div>

				{/* Templates Panel */}
				<div className="w-80 cu-surface border-r flex-shrink-0">
					<TemplatesPanel
						selectedType={selectedType}
						selectedTemplate={selectedTemplate}
						onTemplateSelect={setSelectedTemplate}
					/>
				</div>

				{/* Preview Area */}
				<div className="flex-1 bg-[var(--secondary)]">
					<PreviewPanel
						template={selectedTemplate}
						properties={templateProperties}
					/>
				</div>

				{/* Properties Panel */}
				<div className="w-80 cu-surface border-l flex-shrink-0">
					<PropertyPanel
						template={selectedTemplate}
						properties={templateProperties}
						onPropertiesChange={setTemplateProperties}
					/>
				</div>
			</div>

			{/* Mobile Layout */}
			<div className="lg:hidden min-h-screen flex flex-col">
				{/* Mobile Header */}
				<div className="cu-surface border-b p-4">
					<div className="flex items-center justify-between">
						<div className="flex items-center gap-3">
							<div className="w-10 h-10 bg-[color:var(--primary)] rounded-xl flex items-center justify-center">
								<span className="text-lg font-bold text-[color:var(--primary-foreground)]">S</span>
							</div>
							<div>
								<h1 className="text-lg font-bold text-[color:var(--foreground)]">
									Share Templates
								</h1>
								<p className="text-sm text-[color:var(--muted-foreground)]">Create shares</p>
							</div>
						</div>
						<button className="p-2 text-[color:var(--muted-foreground)]">
							⚙️
						</button>
					</div>
				</div>

				{/* Share Types Navigation */}
				<ShareTypesSidebar
					selectedType={selectedType}
					onTypeSelect={setSelectedType}
				/>

				{/* Mobile Content */}
				<div className="flex-1 overflow-auto">
					{/* Templates Section */}
					<div className="cu-surface border-b">
						<div className="p-4">
							<h2 className="text-lg font-bold text-[color:var(--foreground)] mb-1">
								Select Template
							</h2>
							<p className="text-sm text-[color:var(--muted-foreground)]">Choose from below</p>
						</div>
						<TemplatesPanel
							selectedType={selectedType}
							selectedTemplate={selectedTemplate}
							onTemplateSelect={setSelectedTemplate}
						/>
					</div>

					{/* Preview Section */}
					{selectedTemplate && (
						<div className="bg-[var(--secondary)] border-b border-[color:var(--border)]">
							<div className="p-4">
								<h3 className="text-lg font-bold text-[color:var(--foreground)] mb-1">
									Preview
								</h3>
								<p className="text-sm text-[color:var(--muted-foreground)]">Real-time view</p>
							</div>
							<PreviewPanel
								template={selectedTemplate}
								properties={templateProperties}
							/>
						</div>
					)}

					{/* Properties Section */}
					{selectedTemplate && (
						<div className="cu-surface">
							<div className="p-4">
								<h3 className="text-lg font-bold text-[color:var(--foreground)] mb-1">
									Properties
								</h3>
								<p className="text-sm text-[color:var(--muted-foreground)]">Customize</p>
							</div>
							<PropertyPanel
								template={selectedTemplate}
								properties={templateProperties}
								onPropertiesChange={setTemplateProperties}
							/>
						</div>
					)}
				</div>
			</div>
		</div>
	)
}
