import { BrowserRouter, Route, Routes } from 'react-router-dom'
import RotaCSSGlobal from './layouts/Rota-01-css-global'
import RotaCssModules from './layouts/Rota-02-css-modules'
import RotaTailwind from './layouts/Rota-03-tailwind'
import RotaStyledComponents from './layouts/Rota-04-styled-components'
import RotaRaiz from './layouts/Rota-raiz'
import NotFound from './01-css-global/NotFound'
import Home from './01-css-global/Home'
import HomeModule from './02-css-modules/Home'
import HomeTailwind from './03-tailwind/Home'
import HomeStyledComponents from './04-styled-components/Home'
import { CarrinhoContext } from './context/CarrinhoContext'
import { useMemo, useState } from 'react'
import ListaProdutos from './Produtos/listaProdutos'


function App() {

  const [carrinho, setCarrinho] = useState(0)

  const values = useMemo(() => ({ carrinho, setCarrinho, ListaProdutos}), [carrinho, setCarrinho, ListaProdutos])

  return (
    <CarrinhoContext.Provider value={values}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RotaRaiz />}> 
            <Route path="/01-css-global" element={<RotaCSSGlobal />}> 
              <Route index element={<Home />} />
              <Route path='*' element={<NotFound />}/>
            </Route>
            <Route path="/02-css-modules" element={<RotaCssModules />}>
              <Route index element={<HomeModule />}/>
              <Route path='*' element={<NotFound />}/>
            </Route>
            <Route path='/03-tailwind' element={<RotaTailwind />}>
              <Route index element={<HomeTailwind />}/>
              <Route path='*' element={<NotFound />}/>
            </Route>
            <Route path='/04-styled-components' element={<RotaStyledComponents />}>
              <Route index element={<HomeStyledComponents/>} />
            </Route>
            <Route path='*' element={<NotFound />}/>
          </Route>
          
        </Routes>
      </BrowserRouter>
    </CarrinhoContext.Provider>
  )
}

export default App
