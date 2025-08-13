'use client'

/* eslint-disable @typescript-eslint/no-explicit-any */

import { Template } from '@/app/page'

interface PropertyPanelProps {
  template: Template | null
  properties: Record<string, any>
  onPropertiesChange: (properties: Record<string, any>) => void
}

export default function PropertyPanel({ template, properties, onPropertiesChange }: PropertyPanelProps) {
  const onPropertyChange = (key: string, value: any) => {
    onPropertiesChange({ ...properties, [key]: value })
  }
  
  if (!template) {
    return (
      <div className="h-full flex items-center justify-center cu-surface">
        <div className="text-center p-6">
          <h3 className="text-lg font-bold text-[color:var(--foreground)] mb-2">
            Select a template
          </h3>
          <p className="text-sm text-[color:var(--muted-foreground)]">
            Choose a template to edit properties
          </p>
        </div>
      </div>
    )
  }

  const renderPropertyInput = (key: string, config: any) => {
    const value = properties[key] ?? config.default ?? ''
    const baseInputClasses = "w-full px-3 py-2 cu-input text-sm"
    const baseLabelClasses = "block text-sm font-medium text-[color:var(--muted-foreground)] mb-1"

    switch (config.type) {
      case 'text':
        return (
          <div key={key} className="space-y-1">
            <label className={baseLabelClasses}>{config.label}</label>
            <input
              type="text"
              value={value}
              onChange={(e) => onPropertyChange(key, e.target.value)}
              placeholder={config.placeholder || ''}
              className={baseInputClasses}
            />
          </div>
        )

      case 'textarea':
        return (
          <div key={key} className="space-y-1">
            <label className={baseLabelClasses}>{config.label}</label>
            <textarea
              value={value}
              onChange={(e) => onPropertyChange(key, e.target.value)}
              placeholder={config.placeholder || ''}
              rows={3}
              className={baseInputClasses}
            />
          </div>
        )

      case 'color':
        return (
          <div key={key} className="space-y-1">
            <label className={baseLabelClasses}>{config.label}</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={value}
                onChange={(e) => onPropertyChange(key, e.target.value)}
                className="w-10 h-10 border border-[color:var(--border)] rounded-xl cursor-pointer bg-white/80 backdrop-blur-md"
              />
              <input
                type="text"
                value={value}
                onChange={(e) => onPropertyChange(key, e.target.value)}
                placeholder="#000000"
                className={`${baseInputClasses} flex-1`}
              />
            </div>
          </div>
        )

      case 'select':
        return (
          <div key={key} className="space-y-1">
            <label className={baseLabelClasses}>{config.label}</label>
            <select
              value={value}
              onChange={(e) => onPropertyChange(key, e.target.value)}
              className={baseInputClasses}
            >
              {config.options.map((option: any) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        )

      case 'array':
        return (
          <div key={key} className="space-y-2">
            <div className="flex items-center justify-between">
              <label className={baseLabelClasses}>{config.label}</label>
              <button
                onClick={() => {
                  const newArray = [...(value || []), config.itemDefault || '']
                  onPropertyChange(key, newArray)
                }}
                className="px-2 py-1 cu-button text-sm"
              >
                Add
              </button>
            </div>
            <div className="space-y-2">
              {(value || []).map((item: any, index: number) => (
                <div key={index} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => {
                      const newArray = [...value]
                      newArray[index] = e.target.value
                      onPropertyChange(key, newArray)
                    }}
                    className={baseInputClasses}
                  />
                  <button
                    onClick={() => {
                      const newArray = value.filter((_: any, i: number) => i !== index)
                      onPropertyChange(key, newArray)
                    }}
                    className="text-red-500"
                  >
                    ×
                  </button>
                </div>
              ))}
              {(!value || value.length === 0) && (
                <p className="text-sm text-[color:var(--muted-foreground)]">No items</p>
              )}
            </div>
          </div>
        )

      case 'number':
        return (
          <div key={key} className="space-y-1">
            <label className={baseLabelClasses}>{config.label}</label>
            <input
              type="number"
              value={value}
              onChange={(e) => onPropertyChange(key, parseFloat(e.target.value) || 0)}
              className={baseInputClasses}
            />
          </div>
        )

      case 'url':
        return (
          <div key={key} className="space-y-1">
            <label className={baseLabelClasses}>{config.label}</label>
            <input
              type="url"
              value={value}
              onChange={(e) => onPropertyChange(key, e.target.value)}
              placeholder="https://"
              className={baseInputClasses}
            />
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="h-full flex flex-col cu-surface border-l">
      <div className="p-4 border-b border-[color:var(--border)]">
        <h2 className="text-lg font-bold text-[color:var(--foreground)]">
          Properties
        </h2>
        <p className="text-sm text-[color:var(--muted-foreground)]">
          {template.name}
        </p>
      </div>

      <div className="flex-1 overflow-auto p-4 space-y-4">
        {template.propertyConfig ? (
          Object.entries(template.propertyConfig).map(([key, config]) =>
            renderPropertyInput(key, config)
          )
        ) : (
          Object.entries(template.properties || {}).map(([key, value]) => {
            const config = {
              label: key.charAt(0).toUpperCase() + key.slice(1),
              type: Array.isArray(value) ? 'array' : typeof value === 'string' && value.startsWith('#') ? 'color' : typeof value === 'number' ? 'number' : 'text',
              default: value,
              itemDefault: Array.isArray(value) ? '' : undefined
            }
            return renderPropertyInput(key, config)
          })
        )}
        
        {(!template.propertyConfig && (!template.properties || Object.keys(template.properties).length === 0)) && (
          <p className="text-center text-[color:var(--muted-foreground)]">No properties to edit</p>
        )}
      </div>

      <div className="p-4 border-t border-[color:var(--border)] flex gap-2">
        <button
          onClick={() => {
            if (template.propertyConfig) {
              const resetProps: Record<string, any> = {}
              Object.entries(template.propertyConfig).forEach(([key, config]: [string, any]) => {
                resetProps[key] = config.default ?? ''
              })
              onPropertiesChange(resetProps)
            } else {
              onPropertiesChange({ ...template.properties })
            }
          }}
          className="flex-1 py-2 cu-button-ghost"
        >
          Reset
        </button>
        <button
          onClick={() => console.log('Export', { template, properties })}
          className="flex-1 py-2 cu-button"
        >
          Export
        </button>
      </div>
    </div>
  )
}