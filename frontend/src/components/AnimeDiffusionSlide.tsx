import { useState } from 'react'
import { ActionLink, ProjectBadge } from './slide_helpers'
import type { SlideProps } from './slide_helpers'

import violet_portrait from '../images/anime-diffusion/violet-portrait.webp'
import blue_portrait from '../images/anime-diffusion/blue-portrait.webp'
import amber_portrait from '../images/anime-diffusion/amber-portrait.webp'

const blue_hair_prompt = 'cute girl with long blue hair and purple eyes'

const samples = [
  {
    image: violet_portrait,
    alt: 'Blue-haired character with purple eyes and bright magenta lighting',
    prompt_excerpt: blue_hair_prompt,
  },
  {
    image: blue_portrait,
    alt: 'Blue-haired character in a pale jacket beside a blue curtain',
    prompt_excerpt: blue_hair_prompt,
  },
  {
    image: amber_portrait,
    alt: 'Brown-haired character with flowing hair in warm amber light',
    prompt_excerpt: 'long brown hair blue eyes',
  },
]

export default function AnimeDiffusionSlide({ active }: SlideProps) {
  const [sample_index, set_sample_index] = useState(0)
  const sample = samples[sample_index]

  return (
    <div className='absolute inset-0 overflow-hidden bg-[#100d22] text-white [background:radial-gradient(ellipse_at_76%_39%,#3b2460_0%,transparent_57%),radial-gradient(ellipse_at_100%_100%,#153a46_0%,transparent_55%),linear-gradient(135deg,#0b0a17_10%,#19122e_100%)]'>
      <div className='absolute inset-x-0 top-20 bottom-11 overflow-y-auto overscroll-contain md:top-27 md:bottom-12' inert={!active}>
        <div className='mx-auto grid min-h-full w-full max-w-7xl content-center items-center gap-4 px-5 py-2 sm:px-12 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-8 md:px-14 md:py-3 lg:gap-12 xl:px-16'>
          <section className='mx-auto w-full max-w-md md:mx-0'>
            <ProjectBadge label='ANIME DIFFUSION' className='border-violet-300/30 bg-violet-400/10 text-violet-200' />
            <h2 className='mt-3 text-[clamp(2.25rem,9.5vw,3.25rem)] leading-[0.95] font-semibold tracking-[-0.07em] text-violet-50 md:mt-5 md:text-[clamp(3.2rem,7vw,6.6rem)]'>
              Anime{' '}
              <span className='bg-linear-to-r from-pink-200 via-violet-300 to-cyan-200 bg-clip-text text-transparent md:block'>Diffusion</span>
            </h2>
            <p className='mt-3 max-w-sm text-sm leading-relaxed text-violet-100/85 md:mt-5 md:text-base'>I fine-tuned a compact BK-SDM U-Net to generate <span className='whitespace-nowrap'>512 × 512</span> anime illustrations from text prompts.</p>
            <ul className='mt-3 flex flex-wrap gap-2 text-xs text-violet-100 md:mt-5' aria-label='Model features'>
              <li className='rounded-full border border-violet-300/25 bg-violet-300/10 px-2.5 py-1.5'>CLIP text conditioning</li>
              <li className='rounded-full border border-violet-300/25 bg-violet-300/10 px-2.5 py-1.5'>Seed controls</li>
            </ul>
            <ActionLink href='https://github.com/jaredturck/anime-diffusion' className='mt-3 border-violet-200 bg-violet-200 text-[#1b1230] hover:bg-pink-200 md:mt-6'>View on GitHub</ActionLink>
          </section>

          <figure className='w-full min-w-0 max-w-[clamp(11rem,calc(100dvh-35rem),21rem)] justify-self-center rounded-2xl border border-violet-200/25 bg-[#110d22]/85 p-2 shadow-2xl shadow-black/45 md:max-w-[clamp(18rem,calc(100dvh-12.5rem),37rem)] md:rounded-3xl md:p-3' aria-label='Anime Diffusion sample gallery'>
            <div className='grid gap-2 md:grid-cols-[minmax(0,1fr)_auto] md:gap-3'>
              <img className='aspect-square w-full rounded-xl border border-white/10 bg-violet-950 object-contain md:rounded-2xl' src={sample.image} alt={sample.alt} width={512} height={512} loading='lazy' />
              <div className='flex justify-center gap-2 md:flex-col md:justify-start' role='group' aria-label='Choose a generated sample'>
                {samples.map((option, index) => (
                  <button
                    key={option.image}
                    className='size-12 shrink-0 cursor-pointer rounded-lg border border-white/20 bg-white/5 p-0.5 hover:border-violet-200 aria-pressed:border-pink-200 aria-pressed:bg-pink-200/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200 motion-safe:transition-colors md:size-[clamp(3rem,10dvh,4rem)] md:rounded-xl lg:size-[clamp(3rem,11dvh,4.75rem)]'
                    type='button'
                    aria-label={`Show sample ${index + 1}: ${option.alt}`}
                    aria-pressed={sample_index === index}
                    onClick={() => set_sample_index(index)}
                  >
                    <img className='size-full rounded-[inherit] object-cover' src={option.image} alt='' width={512} height={512} loading='lazy' />
                  </button>
                ))}
              </div>
            </div>
            <figcaption className='mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 border-t border-violet-200/15 px-1 pt-2 text-xs leading-snug text-violet-100/90 md:mt-3 md:px-2 md:pt-3' aria-live='polite'>
              <span className='font-mono text-[0.625rem] font-semibold tracking-widest text-violet-300 uppercase'>Prompt excerpt</span>
              <span className='wrap-anywhere'>“{sample.prompt_excerpt}”</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  )
}
