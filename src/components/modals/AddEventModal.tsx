'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2 } from 'lucide-react';
import { UserEvent } from '@/types';
import { useStore } from '@/store/useStore';

interface AddEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  eventToEdit?: UserEvent | null;
}

export function AddEventModal({ isOpen, onClose, eventToEdit }: AddEventModalProps) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [customType, setCustomType] = useState<'birthday' | 'anniversary' | 'goal' | 'other'>('other');
  const [repeat, setRepeat] = useState<'none' | 'yearly'>('none');
  const [reminder, setReminder] = useState<'none' | '1day' | '3days' | '1week'>('none');
  const [note, setNote] = useState('');

  const addCustomEvent = useStore((state) => state.addCustomEvent);
  const updateCustomEvent = useStore((state) => state.updateCustomEvent);
  const deleteCustomEvent = useStore((state) => state.deleteCustomEvent);

  const isEditing = !!eventToEdit;

  // Populate form when editing
  useEffect(() => {
    if (eventToEdit) {
      setName(eventToEdit.name);
      setDate(eventToEdit.date.toISOString().split('T')[0]);
      setDescription(eventToEdit.description || '');
      setCustomType(eventToEdit.customType || 'other');
      setRepeat(eventToEdit.repeat || 'none');
      setReminder(eventToEdit.reminder || 'none');
      setNote(eventToEdit.note || '');
    }
  }, [eventToEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !date) return;

    const eventData: UserEvent = {
      id: eventToEdit?.id || `custom-${Date.now()}`,
      name,
      date: new Date(date),
      type: 'custom',
      customType,
      repeat,
      reminder,
      note,
      description: description || undefined,
      quarter: Math.ceil((new Date(date).getMonth() + 1) / 3),
    };

    if (isEditing) {
      updateCustomEvent(eventData.id, eventData);
    } else {
      addCustomEvent(eventData);
    }

    // Reset form
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setName('');
    setDate('');
    setDescription('');
    setCustomType('other');
    setRepeat('none');
    setReminder('none');
    setNote('');
  };

  const handleDelete = () => {
    if (eventToEdit && confirm('确定要删除这个事件吗?')) {
      deleteCustomEvent(eventToEdit.id);
      resetForm();
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4 overflow-y-auto">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-lg w-full p-8 relative my-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Title */}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                {isEditing ? '编辑自定义事件' : '添加自定义事件'}
              </h2>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Event name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    事件名称 *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    minLength={2}
                    maxLength={50}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="例如: 妈妈生日"
                  />
                </div>

                {/* Event date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    日期 *
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                </div>

                {/* Event type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    事件类型
                  </label>
                  <select
                    value={customType}
                    onChange={(e) => setCustomType(e.target.value as any)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  >
                    <option value="birthday">🎂 生日</option>
                    <option value="anniversary">💕 纪念日</option>
                    <option value="goal">🎯 目标</option>
                    <option value="other">📌 其他</option>
                  </select>
                </div>

                {/* Repeat setting */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    重复设置
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="none"
                        checked={repeat === 'none'}
                        onChange={(e) => setRepeat(e.target.value as any)}
                        className="mr-2"
                      />
                      不重复
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="yearly"
                        checked={repeat === 'yearly'}
                        onChange={(e) => setRepeat(e.target.value as any)}
                        className="mr-2"
                      />
                      每年重复
                    </label>
                  </div>
                </div>

                {/* Reminder */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    提前提醒
                  </label>
                  <select
                    value={reminder}
                    onChange={(e) => setReminder(e.target.value as any)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  >
                    <option value="none">不提醒</option>
                    <option value="1day">1天前</option>
                    <option value="3days">3天前</option>
                    <option value="1week">1周前</option>
                  </select>
                </div>

                {/* Note */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    备注 (可选)
                  </label>
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    rows={2}
                    maxLength={200}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
                    placeholder="添加一些备注..."
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    描述 (可选)
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={2}
                    maxLength={200}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
                    placeholder="添加一些描述..."
                  />
                </div>

                {/* Submit button */}
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    取消
                  </button>
                  {isEditing && (
                    <button
                      type="button"
                      onClick={handleDelete}
                      className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      删除
                    </button>
                  )}
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    {isEditing ? '保存修改' : '添加事件'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
