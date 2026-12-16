import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\TransactionDetailController::index
 * @see app/Http/Controllers/TransactionDetailController.php:17
 * @route '/transaction-details'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/transaction-details',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\TransactionDetailController::index
 * @see app/Http/Controllers/TransactionDetailController.php:17
 * @route '/transaction-details'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\TransactionDetailController::index
 * @see app/Http/Controllers/TransactionDetailController.php:17
 * @route '/transaction-details'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\TransactionDetailController::index
 * @see app/Http/Controllers/TransactionDetailController.php:17
 * @route '/transaction-details'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\TransactionDetailController::index
 * @see app/Http/Controllers/TransactionDetailController.php:17
 * @route '/transaction-details'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\TransactionDetailController::index
 * @see app/Http/Controllers/TransactionDetailController.php:17
 * @route '/transaction-details'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\TransactionDetailController::index
 * @see app/Http/Controllers/TransactionDetailController.php:17
 * @route '/transaction-details'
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
* @see \App\Http\Controllers\TransactionDetailController::create
 * @see app/Http/Controllers/TransactionDetailController.php:33
 * @route '/transaction-details/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/transaction-details/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\TransactionDetailController::create
 * @see app/Http/Controllers/TransactionDetailController.php:33
 * @route '/transaction-details/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\TransactionDetailController::create
 * @see app/Http/Controllers/TransactionDetailController.php:33
 * @route '/transaction-details/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\TransactionDetailController::create
 * @see app/Http/Controllers/TransactionDetailController.php:33
 * @route '/transaction-details/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\TransactionDetailController::create
 * @see app/Http/Controllers/TransactionDetailController.php:33
 * @route '/transaction-details/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\TransactionDetailController::create
 * @see app/Http/Controllers/TransactionDetailController.php:33
 * @route '/transaction-details/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\TransactionDetailController::create
 * @see app/Http/Controllers/TransactionDetailController.php:33
 * @route '/transaction-details/create'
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
* @see \App\Http\Controllers\TransactionDetailController::store
 * @see app/Http/Controllers/TransactionDetailController.php:46
 * @route '/transaction-details'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/transaction-details',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\TransactionDetailController::store
 * @see app/Http/Controllers/TransactionDetailController.php:46
 * @route '/transaction-details'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\TransactionDetailController::store
 * @see app/Http/Controllers/TransactionDetailController.php:46
 * @route '/transaction-details'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\TransactionDetailController::store
 * @see app/Http/Controllers/TransactionDetailController.php:46
 * @route '/transaction-details'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\TransactionDetailController::store
 * @see app/Http/Controllers/TransactionDetailController.php:46
 * @route '/transaction-details'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\TransactionDetailController::show
 * @see app/Http/Controllers/TransactionDetailController.php:63
 * @route '/transaction-details/{transactionDetail}'
 */
export const show = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/transaction-details/{transactionDetail}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\TransactionDetailController::show
 * @see app/Http/Controllers/TransactionDetailController.php:63
 * @route '/transaction-details/{transactionDetail}'
 */
show.url = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { transactionDetail: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { transactionDetail: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    transactionDetail: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        transactionDetail: typeof args.transactionDetail === 'object'
                ? args.transactionDetail.id
                : args.transactionDetail,
                }

    return show.definition.url
            .replace('{transactionDetail}', parsedArgs.transactionDetail.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\TransactionDetailController::show
 * @see app/Http/Controllers/TransactionDetailController.php:63
 * @route '/transaction-details/{transactionDetail}'
 */
show.get = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\TransactionDetailController::show
 * @see app/Http/Controllers/TransactionDetailController.php:63
 * @route '/transaction-details/{transactionDetail}'
 */
show.head = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\TransactionDetailController::show
 * @see app/Http/Controllers/TransactionDetailController.php:63
 * @route '/transaction-details/{transactionDetail}'
 */
    const showForm = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\TransactionDetailController::show
 * @see app/Http/Controllers/TransactionDetailController.php:63
 * @route '/transaction-details/{transactionDetail}'
 */
        showForm.get = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\TransactionDetailController::show
 * @see app/Http/Controllers/TransactionDetailController.php:63
 * @route '/transaction-details/{transactionDetail}'
 */
        showForm.head = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\TransactionDetailController::edit
 * @see app/Http/Controllers/TransactionDetailController.php:75
 * @route '/transaction-details/{transactionDetail}/edit'
 */
export const edit = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/transaction-details/{transactionDetail}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\TransactionDetailController::edit
 * @see app/Http/Controllers/TransactionDetailController.php:75
 * @route '/transaction-details/{transactionDetail}/edit'
 */
edit.url = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { transactionDetail: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { transactionDetail: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    transactionDetail: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        transactionDetail: typeof args.transactionDetail === 'object'
                ? args.transactionDetail.id
                : args.transactionDetail,
                }

    return edit.definition.url
            .replace('{transactionDetail}', parsedArgs.transactionDetail.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\TransactionDetailController::edit
 * @see app/Http/Controllers/TransactionDetailController.php:75
 * @route '/transaction-details/{transactionDetail}/edit'
 */
edit.get = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\TransactionDetailController::edit
 * @see app/Http/Controllers/TransactionDetailController.php:75
 * @route '/transaction-details/{transactionDetail}/edit'
 */
edit.head = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\TransactionDetailController::edit
 * @see app/Http/Controllers/TransactionDetailController.php:75
 * @route '/transaction-details/{transactionDetail}/edit'
 */
    const editForm = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\TransactionDetailController::edit
 * @see app/Http/Controllers/TransactionDetailController.php:75
 * @route '/transaction-details/{transactionDetail}/edit'
 */
        editForm.get = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\TransactionDetailController::edit
 * @see app/Http/Controllers/TransactionDetailController.php:75
 * @route '/transaction-details/{transactionDetail}/edit'
 */
        editForm.head = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\TransactionDetailController::update
 * @see app/Http/Controllers/TransactionDetailController.php:88
 * @route '/transaction-details/{transactionDetail}'
 */
export const update = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/transaction-details/{transactionDetail}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\TransactionDetailController::update
 * @see app/Http/Controllers/TransactionDetailController.php:88
 * @route '/transaction-details/{transactionDetail}'
 */
update.url = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { transactionDetail: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { transactionDetail: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    transactionDetail: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        transactionDetail: typeof args.transactionDetail === 'object'
                ? args.transactionDetail.id
                : args.transactionDetail,
                }

    return update.definition.url
            .replace('{transactionDetail}', parsedArgs.transactionDetail.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\TransactionDetailController::update
 * @see app/Http/Controllers/TransactionDetailController.php:88
 * @route '/transaction-details/{transactionDetail}'
 */
update.put = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\TransactionDetailController::update
 * @see app/Http/Controllers/TransactionDetailController.php:88
 * @route '/transaction-details/{transactionDetail}'
 */
update.patch = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\TransactionDetailController::update
 * @see app/Http/Controllers/TransactionDetailController.php:88
 * @route '/transaction-details/{transactionDetail}'
 */
    const updateForm = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\TransactionDetailController::update
 * @see app/Http/Controllers/TransactionDetailController.php:88
 * @route '/transaction-details/{transactionDetail}'
 */
        updateForm.put = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\TransactionDetailController::update
 * @see app/Http/Controllers/TransactionDetailController.php:88
 * @route '/transaction-details/{transactionDetail}'
 */
        updateForm.patch = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\TransactionDetailController::destroy
 * @see app/Http/Controllers/TransactionDetailController.php:105
 * @route '/transaction-details/{transactionDetail}'
 */
export const destroy = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/transaction-details/{transactionDetail}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\TransactionDetailController::destroy
 * @see app/Http/Controllers/TransactionDetailController.php:105
 * @route '/transaction-details/{transactionDetail}'
 */
destroy.url = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { transactionDetail: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { transactionDetail: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    transactionDetail: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        transactionDetail: typeof args.transactionDetail === 'object'
                ? args.transactionDetail.id
                : args.transactionDetail,
                }

    return destroy.definition.url
            .replace('{transactionDetail}', parsedArgs.transactionDetail.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\TransactionDetailController::destroy
 * @see app/Http/Controllers/TransactionDetailController.php:105
 * @route '/transaction-details/{transactionDetail}'
 */
destroy.delete = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\TransactionDetailController::destroy
 * @see app/Http/Controllers/TransactionDetailController.php:105
 * @route '/transaction-details/{transactionDetail}'
 */
    const destroyForm = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\TransactionDetailController::destroy
 * @see app/Http/Controllers/TransactionDetailController.php:105
 * @route '/transaction-details/{transactionDetail}'
 */
        destroyForm.delete = (args: { transactionDetail: number | { id: number } } | [transactionDetail: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const transactionDetails = {
    index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default transactionDetails