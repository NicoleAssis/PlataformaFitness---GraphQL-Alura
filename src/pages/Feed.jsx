import { useState } from 'react'
import { useQuery, useMutation } from '@apollo/client' // CORREÇÃO: Importado useMutation
import Header from '../components/layout/Header'
import Sidebar from '../components/layout/Sidebar'
import BottomNavigation from '../components/layout/BottomNavigation'
import WorkoutCard from '../components/ui/WorkoutCard'
import FloatingActionButton from '../components/ui/FloatingActionButton'
import ErrorMessage from '../components/ui/ErrorMessage'
import Dropdown from '../components/ui/Dropdown'
import { GET_FEED_BY_CATEGORY, GET_FEED } from "../../database/graphql/queries/feed"
import { DELETE_FEED_POST } from '../../database/graphql/mutation/feed'

function Feed({ onNavigateToNewPost, onNavigateToProfile, onLogout }) {
  const [activeItem, setActiveItem] = useState('feed')
  const [selectedCategory, setSelectedCategory] = useState('')

  const { loading, error, data } = useQuery(
    selectedCategory ? GET_FEED_BY_CATEGORY : GET_FEED,
    {
      variables: selectedCategory ? { category: selectedCategory } : {},
    }
  )

  const [deleteFeedPost] = useMutation(DELETE_FEED_POST, {
    // Mantemos o refetch como segurança extra
    refetchQueries: [{ query: GET_FEED }, { query: GET_FEED_BY_CATEGORY }],

    update: (cache, { data: { deleteFeed } }) => {
      if (!deleteFeed) return;

      // 1. Atualização do Feed Geral
      try {
        const existingFeed = cache.readQuery({ query: GET_FEED });
        if (existingFeed?.allFeeds) {
          cache.writeQuery({
            query: GET_FEED,
            data: {
              allFeeds: existingFeed.allFeeds.filter((post) => post.id !== deleteFeed.id),
            },
          });
        }
      } catch (e) { console.warn('Feed geral não cacheado.'); }

      // 2. Atualização do Feed por Categoria
      try {
        const categoryVars = { category: deleteFeed.category };
        const existingCat = cache.readQuery({
          query: GET_FEED_BY_CATEGORY,
          variables: categoryVars
        });

        if (existingCat?.allFeeds) {
          cache.writeQuery({
            query: GET_FEED_BY_CATEGORY,
            variables: categoryVars,
            data: {
              allFeeds: existingCat.allFeeds.filter((post) => post.id !== deleteFeed.id)
            }
          });
        }
      } catch (e) { console.warn('Categoria não cacheada.'); }
    }
  });

  const handleMenuClick = (itemId) => {
    setActiveItem(itemId)
    if (itemId === 'profile') onNavigateToProfile?.()
    else if (itemId === 'logout') onLogout?.()
  }

  const workouts = data?.allFeeds ? data.allFeeds.map(item => ({
    ...item,
    ...(item.stats || {})
  })) : []

  const categories = [
    { label: 'Todos', value: '' },
    { label: 'Corrida', value: 'corrida' },
    { label: 'Caminhada', value: 'caminhada' }
  ]

  const handleDelete = (id) => {
    if (confirm("Excluir este treino?")) {
      deleteFeedPost({ variables: { id } });
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="md:flex">
        <Sidebar activeItem={activeItem} onItemClick={handleMenuClick} />
        <main className="flex-1 p-4 md:p-6 pb-20 md:pb-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl font-bold mb-6 hidden md:block">Feed de Treinos</h1>
            <Dropdown
              options={categories}
              value={selectedCategory}
              onChange={setSelectedCategory}
              placeholder="Todos"
              className="mb-6"
            />

            {loading ? (
              <div className="flex flex-col items-center py-12">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-primary"></div>
              </div>
            ) : error ? (
              <ErrorMessage message="Erro ao carregar feed" error={error.message} />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {workouts.map((workout) => (
                  <WorkoutCard key={workout.id} workout={workout} onDelete={handleDelete} />
                ))}
              </div>
            )}
            
            {!loading && workouts.length === 0 && (
               <p className="text-center py-20 text-gray-400">Nenhum treino disponível.</p>
            )}
          </div>
        </main>
      </div>
      <BottomNavigation activeItem={activeItem} onItemClick={handleMenuClick} />
      <FloatingActionButton onClick={onNavigateToNewPost} />
    </div>
  )
}

export default Feed;