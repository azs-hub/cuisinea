import { describe, it, expect } from '@jest/globals'
import { mount } from '@vue/test-utils'
import { Input } from '@/components/ui/input'

describe('Input (ui)', () => {
  it('Displays the model value', () => {
    const wrapper = mount(Input, { props: { modelValue: 'Curry' } })

    expect((wrapper.element as HTMLInputElement).value).toBe('Curry')
  })

  it('Emits the new value when the user types', async () => {
    const wrapper = mount(Input, { props: { modelValue: '' } })

    await wrapper.setValue('Pasta')

    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['Pasta'])
  })

  it('Forwards attributes to the input', () => {
    const wrapper = mount(Input, { attrs: { placeholder: 'Search a recipe', type: 'search' } })

    expect(wrapper.attributes('placeholder')).toBe('Search a recipe')
    expect(wrapper.attributes('type')).toBe('search')
  })
})
