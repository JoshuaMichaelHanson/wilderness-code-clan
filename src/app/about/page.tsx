import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from '@/components/SocialIcons'
import portraitImage from '@/images/portrait.jpg'
import jmhPortraitImage from '@/images/jmh-portrait.jpg'

function SocialLink({
  className,
  href,
  children,
  icon: Icon,
}: {
  className?: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <li className={clsx(className, 'flex')}>
      <Link
        href={href}
        className="group flex text-sm font-medium text-zinc-800 transition hover:text-teal-500 dark:text-zinc-200 dark:hover:text-teal-500"
      >
        <Icon className="h-6 w-6 flex-none fill-zinc-500 transition group-hover:fill-teal-500" />
        <span className="ml-4">{children}</span>
      </Link>
    </li>
  )
}

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

export const metadata: Metadata = {
  title: 'About',
  description:
    "I’m Josh Hanson. I live in Rochester, Minnesota, where I work as a senior software engineer.",
}

export default function About() {
  return (
    <Container className="mt-16 sm:mt-32">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-20">
          <div className="max-w-xs px-2.5 lg:max-w-none">
            <Image
              src={jmhPortraitImage}
              alt=""
              sizes="(min-width: 1024px) 32rem, 20rem"
              className="aspect-square rotate-3 rounded-2xl bg-zinc-100 object-cover dark:bg-zinc-800"
            />
          </div>
        </div>
        <div className="lg:order-first lg:row-span-2">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            I&#39;m Joshua M. Hanson. I reside in Rochester, MN, with my beautiful wife, two sons, one dog and a brand new kitten.
            Currently working at the Mayo Clinic as a Senior Software Engineer.
          </h1>
          <div className="mt-6 space-y-7 text-base text-zinc-600 dark:text-zinc-400">
            <p>
              I&#39;ve been programming computers since 1987 when I wrote my first Atari 400 basic program.
              War Games had just come out and the kids on the block were convinced that I was hacking government systems.
              I was not of course simply moving to a different screen after entering a fake name and password.
            </p>
            <p>
              Once we got a computer with a modem we were the first people on the block to have Sierra Online.
              Leisure Suit Larry was the considered controversial at the time if only they could have predicted where that would go, lol.
              Duke Nukem 3D came out in 1994 and we were building our own levels playing multiplayer 1v1 online and 4v4 at LAN parties.
            </p>
            <p>
              When I was not writing code and playing video games I was outside.  We lived on a couple acres just outside of city limits.
              Every kid in the surrounding area had 3-wheelers (4-wheelers after those were invented), dirtbikes, and snowmobiles.
              When we wanted to go to town it was bmx bike or skateboard.  My buddy Corey had a 12&#39; vert ramp in his parents backyard
              and a 3&#39; mini-ramp in the garage.
            </p>
            <p>
              I first started Snowboarding in Jr. High Ski Club (1990).  Bought a used board off my girlfriends brother (doctors son).  It was
              a 1987 Burton Elite v-tail.  I just found out Burton has brought this board back for 2024 and might have to get me one.
              My first trip to the mountains was 1998 we took the train to Whitefish Montana to ride Big Mountain.
              Brennen, his brother Tony and me rode for 12 hours not knowing what to expect.  Back then the train still had a smoking car
              and a fully stocked bar.  The train is a great place to meet random people who are not flying for whatever reason.
              The first run we went down I took one carve and flipped over.  I did about 100 back flips down the mountain falling into deep
              fresh powder with each rotation.  When I finally stopped Brennen had done the same and were were looking at each other laughing
              coming to terms that neither one of us were injured. I was hooked riding fresh powder is a feeling you can only experience its
              impossible to explain.  If you have never tried it I highly recommend it!
            </p>
            <p>
              Today I ride e-mnt bike, jetski, onewheel, snowboard, hike, fish, and camp.  We have a family cabin on Pelican Lake and take one or two
              family trips every year.  I program at work and program for fun.  I also facilitate a few courses at BU to keep my skills sharp.
              I have a 3-speed 1977 cj-5 jeep with the 304 V8.  1963 1/2 Ford Falcon (my first car and yes its for sale).  Life has been good
              and want to document my journey.  This blog has been along time in the making and now it is a reality.  If you are still reading
              hope you enjoy the content and thank you for stopping by.
            </p>
          </div>
        </div>
        <div className="lg:pl-20">
          <ul role="list">
            <SocialLink href="#" icon={XIcon}>
              Follow on X
            </SocialLink>
            <SocialLink href="#" icon={InstagramIcon} className="mt-4">
              Follow on Instagram
            </SocialLink>
            <SocialLink href="https://github.com/JoshuaMichaelHanson" icon={GitHubIcon} className="mt-4">
              Follow on GitHub
            </SocialLink>
            <SocialLink href="https://www.linkedin.com/in/joshua-hanson-06505564" icon={LinkedInIcon} className="mt-4">
              Follow on LinkedIn
            </SocialLink>
            <SocialLink
              href="mailto:josh@hansonslogic.com"
              icon={MailIcon}
              className="mt-8 border-t border-zinc-100 pt-8 dark:border-zinc-700/40"
            >
              josh@hansonslogic.com
            </SocialLink>
          </ul>
        </div>
      </div>
    </Container>
  )
}
