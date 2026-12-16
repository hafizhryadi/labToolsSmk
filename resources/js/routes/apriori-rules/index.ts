import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\AprioriRuleController::index
 * @see app/Http/Controllers/AprioriRuleController.php:20
 * @route '/apriori-rules'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/apriori-rules',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AprioriRuleController::index
 * @see app/Http/Controllers/AprioriRuleController.php:20
 * @route '/apriori-rules'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AprioriRuleController::index
 * @see app/Http/Controllers/AprioriRuleController.php:20
 * @route '/apriori-rules'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AprioriRuleController::index
 * @see app/Http/Controllers/AprioriRuleController.php:20
 * @route '/apriori-rules'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\AprioriRuleController::index
 * @see app/Http/Controllers/AprioriRuleController.php:20
 * @route '/apriori-rules'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\AprioriRuleController::index
 * @see app/Http/Controllers/AprioriRuleController.php:20
 * @route '/apriori-rules'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\AprioriRuleController::index
 * @see app/Http/Controllers/AprioriRuleController.php:20
 * @route '/apriori-rules'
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
* @see \App\Http\Controllers\AprioriRuleController::create
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/apriori-rules/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AprioriRuleController::create
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AprioriRuleController::create
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AprioriRuleController::create
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\AprioriRuleController::create
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\AprioriRuleController::create
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\AprioriRuleController::create
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/create'
 */
        createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    create.form = createForm
/**
* @see \App\Http\Controllers\AprioriRuleController::store
 * @see app/Http/Controllers/AprioriRuleController.php:77
 * @route '/apriori-rules'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/apriori-rules',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AprioriRuleController::store
 * @see app/Http/Controllers/AprioriRuleController.php:77
 * @route '/apriori-rules'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AprioriRuleController::store
 * @see app/Http/Controllers/AprioriRuleController.php:77
 * @route '/apriori-rules'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\AprioriRuleController::store
 * @see app/Http/Controllers/AprioriRuleController.php:77
 * @route '/apriori-rules'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\AprioriRuleController::store
 * @see app/Http/Controllers/AprioriRuleController.php:77
 * @route '/apriori-rules'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\AprioriRuleController::show
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/{aprioriRule}'
 */
export const show = (args: { aprioriRule: string | number } | [aprioriRule: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/apriori-rules/{aprioriRule}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AprioriRuleController::show
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/{aprioriRule}'
 */
show.url = (args: { aprioriRule: string | number } | [aprioriRule: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { aprioriRule: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    aprioriRule: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        aprioriRule: args.aprioriRule,
                }

    return show.definition.url
            .replace('{aprioriRule}', parsedArgs.aprioriRule.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AprioriRuleController::show
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/{aprioriRule}'
 */
show.get = (args: { aprioriRule: string | number } | [aprioriRule: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AprioriRuleController::show
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/{aprioriRule}'
 */
show.head = (args: { aprioriRule: string | number } | [aprioriRule: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\AprioriRuleController::show
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/{aprioriRule}'
 */
    const showForm = (args: { aprioriRule: string | number } | [aprioriRule: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\AprioriRuleController::show
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/{aprioriRule}'
 */
        showForm.get = (args: { aprioriRule: string | number } | [aprioriRule: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\AprioriRuleController::show
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/{aprioriRule}'
 */
        showForm.head = (args: { aprioriRule: string | number } | [aprioriRule: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\AprioriRuleController::edit
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/{aprioriRule}/edit'
 */
export const edit = (args: { aprioriRule: string | number } | [aprioriRule: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/apriori-rules/{aprioriRule}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AprioriRuleController::edit
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/{aprioriRule}/edit'
 */
edit.url = (args: { aprioriRule: string | number } | [aprioriRule: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { aprioriRule: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    aprioriRule: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        aprioriRule: args.aprioriRule,
                }

    return edit.definition.url
            .replace('{aprioriRule}', parsedArgs.aprioriRule.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AprioriRuleController::edit
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/{aprioriRule}/edit'
 */
edit.get = (args: { aprioriRule: string | number } | [aprioriRule: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\AprioriRuleController::edit
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/{aprioriRule}/edit'
 */
edit.head = (args: { aprioriRule: string | number } | [aprioriRule: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\AprioriRuleController::edit
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/{aprioriRule}/edit'
 */
    const editForm = (args: { aprioriRule: string | number } | [aprioriRule: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\AprioriRuleController::edit
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/{aprioriRule}/edit'
 */
        editForm.get = (args: { aprioriRule: string | number } | [aprioriRule: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\AprioriRuleController::edit
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/{aprioriRule}/edit'
 */
        editForm.head = (args: { aprioriRule: string | number } | [aprioriRule: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    edit.form = editForm
/**
* @see \App\Http\Controllers\AprioriRuleController::update
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/{aprioriRule}'
 */
export const update = (args: { aprioriRule: string | number } | [aprioriRule: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/apriori-rules/{aprioriRule}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\AprioriRuleController::update
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/{aprioriRule}'
 */
update.url = (args: { aprioriRule: string | number } | [aprioriRule: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { aprioriRule: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    aprioriRule: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        aprioriRule: args.aprioriRule,
                }

    return update.definition.url
            .replace('{aprioriRule}', parsedArgs.aprioriRule.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AprioriRuleController::update
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/{aprioriRule}'
 */
update.put = (args: { aprioriRule: string | number } | [aprioriRule: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\AprioriRuleController::update
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/{aprioriRule}'
 */
update.patch = (args: { aprioriRule: string | number } | [aprioriRule: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\AprioriRuleController::update
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/{aprioriRule}'
 */
    const updateForm = (args: { aprioriRule: string | number } | [aprioriRule: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\AprioriRuleController::update
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/{aprioriRule}'
 */
        updateForm.put = (args: { aprioriRule: string | number } | [aprioriRule: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\AprioriRuleController::update
 * @see app/Http/Controllers/AprioriRuleController.php:0
 * @route '/apriori-rules/{aprioriRule}'
 */
        updateForm.patch = (args: { aprioriRule: string | number } | [aprioriRule: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\AprioriRuleController::destroy
 * @see app/Http/Controllers/AprioriRuleController.php:95
 * @route '/apriori-rules/{aprioriRule}'
 */
export const destroy = (args: { aprioriRule: number | { id: number } } | [aprioriRule: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/apriori-rules/{aprioriRule}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\AprioriRuleController::destroy
 * @see app/Http/Controllers/AprioriRuleController.php:95
 * @route '/apriori-rules/{aprioriRule}'
 */
destroy.url = (args: { aprioriRule: number | { id: number } } | [aprioriRule: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { aprioriRule: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { aprioriRule: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    aprioriRule: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        aprioriRule: typeof args.aprioriRule === 'object'
                ? args.aprioriRule.id
                : args.aprioriRule,
                }

    return destroy.definition.url
            .replace('{aprioriRule}', parsedArgs.aprioriRule.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AprioriRuleController::destroy
 * @see app/Http/Controllers/AprioriRuleController.php:95
 * @route '/apriori-rules/{aprioriRule}'
 */
destroy.delete = (args: { aprioriRule: number | { id: number } } | [aprioriRule: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\AprioriRuleController::destroy
 * @see app/Http/Controllers/AprioriRuleController.php:95
 * @route '/apriori-rules/{aprioriRule}'
 */
    const destroyForm = (args: { aprioriRule: number | { id: number } } | [aprioriRule: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\AprioriRuleController::destroy
 * @see app/Http/Controllers/AprioriRuleController.php:95
 * @route '/apriori-rules/{aprioriRule}'
 */
        destroyForm.delete = (args: { aprioriRule: number | { id: number } } | [aprioriRule: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
/**
* @see \App\Http\Controllers\AprioriRuleController::calculate
 * @see app/Http/Controllers/AprioriRuleController.php:56
 * @route '/apriori-rules/calculate'
 */
export const calculate = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: calculate.url(options),
    method: 'post',
})

calculate.definition = {
    methods: ["post"],
    url: '/apriori-rules/calculate',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AprioriRuleController::calculate
 * @see app/Http/Controllers/AprioriRuleController.php:56
 * @route '/apriori-rules/calculate'
 */
calculate.url = (options?: RouteQueryOptions) => {
    return calculate.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AprioriRuleController::calculate
 * @see app/Http/Controllers/AprioriRuleController.php:56
 * @route '/apriori-rules/calculate'
 */
calculate.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: calculate.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\AprioriRuleController::calculate
 * @see app/Http/Controllers/AprioriRuleController.php:56
 * @route '/apriori-rules/calculate'
 */
    const calculateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: calculate.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\AprioriRuleController::calculate
 * @see app/Http/Controllers/AprioriRuleController.php:56
 * @route '/apriori-rules/calculate'
 */
        calculateForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: calculate.url(options),
            method: 'post',
        })
    
    calculate.form = calculateForm
const aprioriRules = {
    index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
calculate: Object.assign(calculate, calculate),
}

export default aprioriRules