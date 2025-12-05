import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const ErrorPage = () => {
  return (
    <div className="flex h-screen max-h-screen max-w-screen text-start lg:mx-40">
    <section className="remove-scrollbar container">
      <div className="sub-container max-w-[860px] flex-1 flex-col py-10">
        <div className="flex-col flex-center h-screen justify-center align-middle">
          <Link href="/">
            <Image
              src="/assets/icons/logo-full.png"
              height={500}
              width={500}
              alt="logo"
              className="mb-20 lg:mb-32"
            />
          </Link>
          <div className="header">
            <h1 className="text-6xl mb-5">
              <span className="text-9xl">
              404 - <br/>
              </span> 
              Pagina <br/>
              Não Encontrada
            </h1>
            <h3 className="text-5xl font-medium">
              Esta pagina não foi encontrada.
            </h3>
            <p className="text-2xl text-neutral-500 mt-10 lg:text-center">
              Volte pois essa pagina nao existe!
            </p>
            <p className="text-sm text-neutral-500 text-medium mt-5 lg:text-center">
              Se voce acha que isso é um erro, entre em contato com o Administrador do Sistema
            </p>
          </div>
        </div>
    </div>
  </section>
  <Image
    src="/assets/images/nurse-404.png"
    height={1000}
    width={1000}
    alt="patient"
    className="side-img max-w-[390px]"
  />
</div>
  )
}

export default ErrorPage
