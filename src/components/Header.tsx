import { useEffect, useMemo, useState, type ChangeEvent } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useAppStore } from "../stores/useAppStore"

export default function Header() {
    const [searchFilters, setSearchFilters] = useState({
        ingredient: '',
        category: ''
    })

    const getClassIsActive = (isActive : boolean) => {
        return isActive ? 'text-orange-500 uppercase font-bold' : 'text-white uppercase font-bold'
    }

    const { pathname } = useLocation()
    const isHome = useMemo(() => pathname === '/' , [pathname])

    const fetchCategories = useAppStore((state) => state.fetchCategories)
    const categories = useAppStore((state) => state.categories)
    const searchRecipes = useAppStore((state) => state.searchRecipes)
    const showNotification = useAppStore((state) => state.showNotification)

    useEffect(() => {
        fetchCategories()
    }, [])

    const handleChange = (e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLSelectElement>) => {
        setSearchFilters({
            ...searchFilters,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e: ChangeEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (Object.values(searchFilters).includes('')) {
            showNotification({
                text: 'Todos los campos son obligatorios',
                error: true
            })
            return
        }

        searchRecipes(searchFilters)
    }

    return (
        <header className={ isHome ? 'bg-header bg-center bg-cover' : 'bg-slate-800'}>
            <div className="mx-auto container px-5 py-16">
                <div className="flex justify-between items-center">
                    <div>
                        <img className="w-32" src="/logo.svg" alt="logotipo" />
                    </div>

                    <nav className="flex gap-4">
                        <NavLink to="/"
                            className={({isActive}) => getClassIsActive(isActive)}
                        >
                            Inicio
                        </NavLink>
                        <NavLink 
                            to="/favorites"
                            className={({isActive}) => getClassIsActive(isActive)}
                        >
                            Favoritos
                        </NavLink>
                        <NavLink 
                            to="/generate"
                            className={({isActive}) => getClassIsActive(isActive)}
                        >
                            Generar con IA
                        </NavLink>
                    </nav>
                </div>

                {isHome && (
                    <form
                        onSubmit={handleSubmit}
                        className="md:w-1/2 2xl:w-1/3 bg-orange-400 my-32 p-10 rounded-lg shadow space-y-6"
                    >
                        <div className="space-y-4">
                            <label 
                                htmlFor="ingredient"
                                className="block text-white uppercase font-extrabold text-lg"
                            >
                                Nombre o ingrediente
                            </label>
                            <input 
                                id="ingredient"
                                type="text"
                                name="ingredient"
                                className="p-3 w-full rounded-lg focus:outline-none bg-white"
                                placeholder="Nombre o ingrediente. Ej. Vodka, Tequila, Café"
                                onChange={handleChange}
                                value={searchFilters.ingredient}
                            />
                        </div>
                        <div className="space-y-4">
                            <label 
                                htmlFor="category"
                                className="block text-white uppercase font-extrabold text-lg"
                            >
                                Categoría
                            </label>
                            <select 
                                id="category"
                                name="category"
                                className="p-3 w-full rounded-lg focus:outline-none bg-white"
                                onChange={handleChange}
                                value={searchFilters.category}
                            >
                                <option value="">-- Seleccione --</option>
                                {categories.drinks.map((drink) => (
                                    <option 
                                        key={drink.strCategory} 
                                        value={drink.strCategory}
                                    >
                                        {drink.strCategory}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <input 
                            type="submit" 
                            value="Buscar recetas"
                            className="cursor-pointer bg-orange-800 hover:bg-orange-900 text-white font-extrabold w-full p-1 rounded-lg uppercase"
                        />
                    </form>
                )}
            </div>
        </header>
    )
}
