import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\ToolController::api
 * @see app/Http/Controllers/ToolController.php:112
 * @route '/api/tools/recommendations'
 */
export const api = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: api.url(options),
    method: 'post',
})

api.definition = {
    methods: ["post"],
    url: '/api/tools/recommendations',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ToolController::api
 * @see app/Http/Controllers/ToolController.php:112
 * @route '/api/tools/recommendations'
 */
api.url = (options?: RouteQueryOptions) => {
    return api.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ToolController::api
 * @see app/Http/Controllers/ToolController.php:112
 * @route '/api/tools/recommendations'
 */
api.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: api.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\ToolController::api
 * @see app/Http/Controllers/ToolController.php:112
 * @route '/api/tools/recommendations'
 */
    const apiForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: api.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ToolController::api
 * @see app/Http/Controllers/ToolController.php:112
 * @route '/api/tools/recommendations'
 */
        apiForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: api.url(options),
            method: 'post',
        })
    
    api.form = apiForm
const recommendations = {
    api: Object.assign(api, api),
}

export default recommendations