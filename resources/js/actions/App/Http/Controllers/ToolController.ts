import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\ToolController::landing
 * @see app/Http/Controllers/ToolController.php:33
 * @route '/'
 */
export const landing = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: landing.url(options),
    method: 'get',
})

landing.definition = {
    methods: ["get","head"],
    url: '/',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ToolController::landing
 * @see app/Http/Controllers/ToolController.php:33
 * @route '/'
 */
landing.url = (options?: RouteQueryOptions) => {
    return landing.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ToolController::landing
 * @see app/Http/Controllers/ToolController.php:33
 * @route '/'
 */
landing.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: landing.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ToolController::landing
 * @see app/Http/Controllers/ToolController.php:33
 * @route '/'
 */
landing.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: landing.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ToolController::landing
 * @see app/Http/Controllers/ToolController.php:33
 * @route '/'
 */
    const landingForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: landing.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ToolController::landing
 * @see app/Http/Controllers/ToolController.php:33
 * @route '/'
 */
        landingForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: landing.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ToolController::landing
 * @see app/Http/Controllers/ToolController.php:33
 * @route '/'
 */
        landingForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: landing.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    landing.form = landingForm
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
/**
* @see \App\Http\Controllers\ToolController::getRecommendationsApi
 * @see app/Http/Controllers/ToolController.php:112
 * @route '/api/tools/recommendations'
 */
export const getRecommendationsApi = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: getRecommendationsApi.url(options),
    method: 'post',
})

getRecommendationsApi.definition = {
    methods: ["post"],
    url: '/api/tools/recommendations',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ToolController::getRecommendationsApi
 * @see app/Http/Controllers/ToolController.php:112
 * @route '/api/tools/recommendations'
 */
getRecommendationsApi.url = (options?: RouteQueryOptions) => {
    return getRecommendationsApi.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ToolController::getRecommendationsApi
 * @see app/Http/Controllers/ToolController.php:112
 * @route '/api/tools/recommendations'
 */
getRecommendationsApi.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: getRecommendationsApi.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\ToolController::getRecommendationsApi
 * @see app/Http/Controllers/ToolController.php:112
 * @route '/api/tools/recommendations'
 */
    const getRecommendationsApiForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: getRecommendationsApi.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ToolController::getRecommendationsApi
 * @see app/Http/Controllers/ToolController.php:112
 * @route '/api/tools/recommendations'
 */
        getRecommendationsApiForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: getRecommendationsApi.url(options),
            method: 'post',
        })
    
    getRecommendationsApi.form = getRecommendationsApiForm
const ToolController = { landing, index, show, getRecommendationsApi }

export default ToolController