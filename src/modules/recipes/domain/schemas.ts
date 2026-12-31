import { z } from 'zod'

export const CATEGORIES = ['Starter', 'Main', 'Dessert'] as const
export const TAGS = [
  'Vegetarian',
  'Vegan',
  'Pasta',
  'Curry',
  'Chicken',
  'Indian',
  'Mexican',
  'Italian',
  'Soup',
  'Salad',
] as const
export const UNITS = ['g', 'kg', 'ml', 'l', 'tsp', 'tbsp', 'piece', 'pinch'] as const
export const LEVELS = ['Easy', 'Intermediate', 'Difficult'] as const
export const COSTS = ['€', '€€', '€€€'] as const
export const MAX_TAGS = 3

const requiredText = (message: string) => z.string().trim().min(1, message)
const minutes = z.number().int().nonnegative()

export const ingredientSchema = z.object({
  name: requiredText('Name the ingredient'),
  // null means "to taste": it never scales
  quantity: z.number().positive('Quantity must be above 0').nullable(),
  unit: z.enum(UNITS).nullable(),
  note: z.string().trim(),
})

export const stepSchema = z.object({
  text: requiredText('Describe the step'),
})

/** What the author writes, when creating as well as when editing. */
export const recipeInputSchema = z.object({
  title: requiredText('Add a title'),
  description: z.string().trim(),
  photo: requiredText('Choose a photo'),
  category: z.enum(CATEGORIES, { required_error: 'Choose a category' }),
  tags: z
    .array(z.enum(TAGS))
    .max(MAX_TAGS, `Choose up to ${MAX_TAGS} tags`)
    .refine((tags) => new Set(tags).size === tags.length, 'Tags must be different'),
  servings: z.number().int().min(1, 'At least 1 serving'),
  level: z.enum(LEVELS),
  cost: z.enum(COSTS),
  prepTimeMin: minutes,
  cookTimeMin: minutes,
  ingredients: z.array(ingredientSchema).min(1, 'Add at least one ingredient'),
  // The order of the array is the order of the steps
  steps: z.array(stepSchema).min(1, 'Add at least one step'),
  authorTip: z.string().trim(),
})

/** A saved recipe: the input plus what only the data layer may set. */
export const recipeSchema = recipeInputSchema.extend({
  id: z.string().min(1),
  authorId: z.string().min(1),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
})

export const favoriteSchema = z.object({
  userId: z.string().min(1),
  recipeId: z.string().min(1),
})

export type Unit = (typeof UNITS)[number]
export type Ingredient = z.infer<typeof ingredientSchema>
export type RecipeInput = z.infer<typeof recipeInputSchema>
export type Recipe = z.infer<typeof recipeSchema>
export type Favorite = z.infer<typeof favoriteSchema>
