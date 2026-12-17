import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
import recommendations from './recommendations'
/**
* @see \App\Http\Controllers\ToolController::index
 * @see app/Http/Controllers/ToolController.php:55
 * @route '/tools'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/tools',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ToolController::index
 * @see app/Http/Controllers/ToolController.php:55
 * @route '/tools'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ToolController::index
 * @see app/Http/Controllers/ToolController.php:55
 * @route '/tools'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ToolController::index
 * @see app/Http/Controllers/ToolController.php:55
 * @route '/tools'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ToolController::index
 * @see app/Http/Controllers/ToolController.php:55
 * @route '/tools'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ToolController::index
 * @see app/Http/Controllers/ToolController.php:55
 * @route '/tools'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ToolController::index
 * @see app/Http/Controllers/ToolController.php:55
 * @route '/tools'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\ToolController::show
 * @see app/Http/Controllers/ToolController.php:90
 * @route '/tools/{item}'
 */
export const show = (args: { item: string | { item_code: string } } | [item: string | { item_code: string } ] | string | { item_code: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/tools/{item}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ToolController::show
 * @see app/Http/Controllers/ToolController.php:90
 * @route '/tools/{item}'
 */
show.url = (args: { item: string | { item_code: string } } | [item: string | { item_code: string } ] | string | { item_code: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { item: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'item_code' in args) {
            args = { item: args.item_code }
        }
    
    if (Array.isArray(args)) {
        args = {
                    item: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        item: typeof args.item === 'object'
                ? args.item.item_code
                : args.item,
                }

    return show.definition.url
            .replace('{item}', parsedArgs.item.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ToolController::show
 * @see app/Http/Controllers/ToolController.php:90
 * @route '/tools/{item}'
 */
show.get = (args: { item: string | { item_code: string } } | [item: string | { item_code: string } ] | string | { item_code: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ToolController::show
 * @see app/Http/Controllers/ToolController.php:90
 * @route '/tools/{item}'
 */
show.head = (args: { item: string | { item_code: string } } | [item: string | { item_code: string } ] | string | { item_code: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ToolController::show
 * @see app/Http/Controllers/ToolController.php:90
 * @route '/tools/{item}'
 */
    const showForm = (args: { item: string | { item_code: string } } | [item: string | { item_code: string } ] | string | { item_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ToolController::show
 * @see app/Http/Controllers/ToolController.php:90
 * @route '/tools/{item}'
 */
        showForm.get = (args: { item: string | { item_code: string } } | [item: string | { item_code: string } ] | string | { item_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ToolController::show
 * @see app/Http/Controllers/ToolController.php:90
 * @route '/tools/{item}'
 */
        showForm.head = (args: { item: string | { item_code: string } } | [item: string | { item_code: string } ] | string | { item_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
const tools = {
    index: Object.assign(index, index),
show: Object.assign(show, show),
recommendations: Object.assign(recommendations, recommendations),
}

export default tools