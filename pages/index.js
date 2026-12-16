import { Box, Container, Grid, Heading, Text } from 'theme-ui'
import { useEffect } from 'react'
import Head from 'next/head'
import Meta from '@hackclub/meta'
import Icon from '@hackclub/icons'
import Image from 'next/image'
import ExecuteBig from '../public/codedaydc_hack.jpg'
import HackCamp from '../public/sf.jpg'
import HackerGames from '../public/0img_20210830_161125.jpg'
import LaptopDonations from '../public/0screenshot_2021-10-03_at_4.20.30_pm.png'
import Kerala from '../public/0img-20210918-wa0091.jpg'
import HackPenn from '../public/0color_pop.jpg'
import ElonAMA from '../public/elon.jpg'
import SpaceX from '../public/0spacex_and_hack_club.jpg'
import FrontlineNotes from '../public/1ae6618_52a8d7fbf108462a8c540fd13973b879_mv2.jpg'
import Flagship from '../public/flagship.png'
import MAHacks from '../public/0screenshot_2021-10-03_at_4.07.51_pm.png'
import HackCamp2020 from '../public/0img_6447.jpg'
import InnovationCircuit from '../public/0screenshot_2021-10-03_at_3.45.54_pm.png'
import WindyCity from '../public/6screenshot_2021-10-03_at_3.29.29_pm.png'
import CharlotteBridgeEditor from '../public/chea-waters-evans-1-20210323-1536x1025.jpg'
import ZephyrFun from '../public/0screenshot_2021-10-03_at_3.59.34_pm.png'

function hexToRgb(hex) {
  var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      }
    : null
}

export default function Index() {
  useEffect(() => {
    console.log(`
               __
              / _)
     _.----._/ /
    /         /
 __/ (  | (  |
/__.-'|_|--|_|
see the source: https://github.com/hackclub/hackfoundation.org
    `)
  })
  let events = [
    {
      colour: '#ec3750',
      image: ZephyrFun,
      hcbURL: 'https://hcb.hackclub.com/zephyr',
      alt: 'Hacking onboard The Hacker Zephyr'
    },
    {
      colour: '#ff8c37',
      image: CharlotteBridgeEditor,
      hcbURL: 'https://hcb.hackclub.com/the-charlotte-bridge',
      alt: 'Chea Evans, the Editor of the Charlotte Bridge'
    },
    {
      colour: '#f1c40f',
      image: WindyCity,
      hcbURL: 'https://hcb.hackclub.com/windyhacks',
      alt: 'Team selfie at Windy City Hacks!'
    },
    {
      colour: '#33d6a6',
      image: InnovationCircuit,
      hcbURL: 'https://hcb.hackclub.com/the-innovation-circuit',
      alt: 'The Innovation Circuit squad doing some late night bug fixing'
    },
    {
      colour: '#5bc0de',
      image: HackCamp2020,
      hcbURL: 'https://twitter.com/hackcamp2020',
      alt: 'Hacker at Hack Camp 2020'
    },
    {
      colour: '#338eda',
      image: MAHacks,
      hcbURL: 'https://hcb.hackclub.com/mahacks/transactions',
      alt: 'Hackers hanging out at MAHacks 2019'
    },
    {
      colour: '#a633d6',
      image: Flagship,
      hcbURL: 'https://flagship.hackclub.com',
      alt: 'Hack Club leaders helping one another at Flagship'
    },
    {
      colour: '#ec3750',
      image: FrontlineNotes,
      hcbURL: 'https://www.instagram.com/notesforsupport/',
      alt: 'Frontline workers receiving notes for support'
    },
    {
      colour: '#ff8c37',
      image: SpaceX,
      hcbURL: 'https://hcb.hackclub.com/zephyr',
      alt: 'Hack Clubbers at SpaceX after the Hacker Zephyr'
    },
    {
      colour: '#ec3750',
      image: ElonAMA,
      hcbURL: 'https://hackclub.com/elon/',
      alt: 'Hack Club AMA with Elon Musk'
    },
    {
      colour: '#33d6a6',
      image: HackPenn,
      hcbURL: 'https://hcb.hackclub.com/hackpenn',
      alt: 'Hacker at Hack Pennsylvania 2019'
    },
    {
      colour: '#5bc0de',
      image: Kerala,
      hcbURL:
        'https://web.archive.org/web/20250305140019/http://kerala.hackclub.com/',
      alt: 'Hack Club meetup in Kerala'
    },
    {
      colour: '#338eda',
      image: LaptopDonations,
      hcbURL: 'https://www.youtube.com/watch?v=rumyxiDst3w',
      alt: 'Delivering laptops to hackers in rural India'
    },
    {
      colour: '#a633d6',
      image: HackerGames,
      hcbURL: 'https://hcb.hackclub.com/wild-wild-west',
      alt: 'Winner of the Hacker Games 2021'
    },
    {
      colour: '#ec3750',
      image: HackCamp,
      hcbURL: 'https://github.com/hackclub/camp',
      alt: 'The first Hack Camp in SF'
    },
    {
      colour: '#ff8c37',
      image: ExecuteBig,
      hcbURL: 'https://executebig.org/',
      alt: 'An ExecuteBig event, a nonprofit that began on HCB'
    }
  ]

  const publicFilings = [
    {
      year: 2025,
      link: 'https://cdn.hackclub.com/01a2809a-ee9e-7718-9bec-4b3f28aeabc9/990-2025.pdf'
    },
    {
      year: 2024,
      link: 'https://cdn.hackclub.com/019c4366-66a7-7b57-8103-5d7731c114d3/812908499_2024_202533219349309698_990.pdf'
    },
    {
      year: 2023,
      link: 'https://cdn.hackclub.com/019c4366-d33c-7b59-a778-f1a932036d43/812908499_2023_202423209349312247_990.pdf'
    },
    {
      year: 2022,
      link: 'https://cdn.hackclub.com/019c4367-399e-76b5-8198-66ab98fb6ea9/812908499_2022_202333199349306488_990.pdf'
    },
    {
      year: 2021,
      link: 'https://cdn.hackclub.com/019c4367-84af-7e6c-a8bc-cb7dabd69f9f/812908499_2021_202243189349308489_990.pdf'
    },
    {
      year: 2020,
      link: 'https://cdn.hackclub.com/019c4367-d7be-73b2-bf65-933c982b3d07/812908499_2020_202103239349300740_990.pdf'
    },
    {
      year: 2019,
      link: 'https://cdn.hackclub.com/019c4371-164a-70cf-9c75-94498c78672d/812908499_2019_202043159349300849_990.pdf'
    },
    {
      year: 2018,
      link: 'https://cdn.hackclub.com/019c4371-67ac-7e95-9c5c-4e23af67e34c/812908499_2018_17086607_990.pdf'
    },
    {
      year: 2017,
      link: 'https://cdn.hackclub.com/019c4371-b1fd-7d32-bdf9-98af4271b373/812908499_2017_114adaea_990EZ.pdf'
    },
    {
      year: 2016,
      link: 'https://cdn.hackclub.com/019c4371-f12c-7b26-81c7-548097463ecc/812908499_2016_10d1893a_990EZ.pdf'
    }
  ]

  return (
    <Grid
      as="main"
      sx={{
        gridTemplateColumns: '1fr 100vh',
        '@media screen and (orientation: portrait)': {
          gridTemplateColumns: '1fr!important'
        },
        '@media screen and (max-width: calc(100vh + 600px))': {
          gridTemplateColumns: '1fr calc(100vh * 2/3)'
        }
      }}
    >
      <Meta
        as={Head}
        name="The Hack Foundation"
        title="The Hack Foundation"
        description="The Hack Foundation partners with over 500 nonprofit organizations including Hack Clubs, hackathons, Little League teams, newspapers, and everything in between to act as their legal and financial entity."
        image="https://cdn.hackclub.com/019c4372-495b-7fa5-8e57-342ca8906dca/Screenshot%202021-12-16%20at%2021.01.41.png"
      />
      <Container
        py={4}
        px={4}
        sx={{
          maxHeight: ['none', '100vh'],
          overflow: ['visible', 'scroll'],
          fontSize: '1.25rem',
          '@media screen and (orientation: portrait)': {
            maxHeight: 'none'
          }
        }}
      >
        <Heading
          as="h1"
          sx={{
            color: '#ec3750',
            borderBottom: 'rgba(229,231,235,1) solid 2px',
            fontSize: ['1.7rem', '2.5rem'],
            pr: [2, 4],
            mb: 3,
            width: 'max-content'
          }}
        >
          The Hack Foundation
        </Heading>
        <p className="mt-0" style={{ marginTop: '10px!important' }}>
          The Hack Foundation (EIN: 81-2908499) was founded in 2016 to serve as
          the legal entity for{' '}
          <a target="_blank" className="a" href="https://hackclub.com">
            Hack Club
          </a>
          , a nonprofit network of high schoolers creating the coding education
          they wish they could have. The Hack Foundation facilitates hundreds of
          free in-person and online educational opportunities and workshops for
          teenagers in coding, technology, software and hardware.
        </p>
        <p>
          In 2018, The Hack Foundation expanded to act as a nonprofit{' '}
          <a
            target="_blank"
            className="a"
            href="https://en.wikipedia.org/wiki/Fiscal_sponsorship"
          >
            fiscal sponsor
          </a>{' '}
          for Hack&nbsp;Clubs, hackathons, community organizations, and other
          for-good projects.
        </p>
        <p>
          Today, hundreds of diverse groups ranging from a{' '}
          <a
            target="_blank"
            className="a"
            href="https://hcb.hackclub.com/the-charlotte-bridge"
          >
            small town newspaper in Vermont
          </a>{' '}
          to{' '}
          <a
            target="_blank"
            className="a"
            href="https://hcb.hackclub.com/hackpenn"
          >
            the largest high-school hackathon in Pennsylvania
          </a>{' '}
          are fiscally sponsored by The Hack Foundation. Partnered organizations
          receive the benefits of 501(c)(3) nonprofit status, administrative and
          backoffice support, financial oversight, and transparency tools.
        </p>
        <p>
          If you would like to learn more about partnering with The Hack
          Foundation for your organization,{' '}
          <a target="_blank" className="a" href="https://hackclub.com/hcb/">
            please see here.
          </a>
        </p>
        <p>
          The Hack Foundation and all its software have been built over the
          years by teenagers at Hack Club. Today's supporters include Elon Musk,
          Vitalik Buterin, Google.org, among many others and hundreds of
          individual supporters.
        </p>
        <p>
          As it grows, The Hack Foundation is exploring ways in which it can be
          responsible, as part of this we have recently made{' '}
          <a target="_blank" className="a" href="https://hcb.hackclub.com/hq/">
            our entire finances 100% transparent
          </a>
          .
        </p>
        <Box sx={{ borderBottom: 'rgba(229,231,235,1) solid 2px' }} />
        <Grid columns={['1fr', '1fr 1fr']} my={3}>
          <div>
            <h2
              style={{
                marginBlockStart: '0em',
                marginBlockEnd: '0em',
                fontSize: '1.17em'
              }}
            >
              Board of Directors
            </h2>
            <Box sx={{ display: 'flex', flexWrap: 'wrap' }}>
              <Text sx={{ pr: 3 }}>
                <a
                  target="_blank"
                  className="a"
                  href="https://github.com/zachlatta"
                >
                  Zach Latta
                </a>
              </Text>
              <Text sx={{ pr: 3 }}>
                <a
                  target="_blank"
                  className="a"
                  href="https://twitter.com/ChristinaAsquit"
                >
                  Christina Asquith
                </a>
              </Text>
              <Text sx={{ pr: 3 }}>
                <a
                  target="_blank"
                  className="a"
                  href="https://twitter.com/mojombo"
                >
                  Tom Preston-Werner
                </a>
              </Text>
              <a target="_blank" className="a" href="https://twitter.com/sqs">
                Quinn Slack
              </a>
            </Box>
          </div>
          <div>
            <h2
              style={{
                marginBlockStart: '0em',
                marginBlockEnd: '0em',
                fontSize: '1.17em'
              }}
            >
              Public Filings (990s)
            </h2>
            <Box sx={{ display: 'flex', flexWrap: 'wrap' }}>
              {publicFilings.map(({ year, link }) => (
                <a
                  key={year}
                  target="_blank"
                  className="a"
                  style={{ marginRight: '12px' }}
                  href={link}
                >
                  {year}
                </a>
              ))}
            </Box>
          </div>
        </Grid>
        <Box sx={{ borderBottom: 'rgba(229,231,235,1) solid 2px', mb: 3 }} />
        <Box sx={{ margin: 'auto', textAlign: 'center', mt: 4 }}>
          <a href="https://hackclub.com/">
            <Image
              src="https://assets.hackclub.com/flag-standalone.png"
              alt="Hack Club flag"
              width={100}
              height={35}
            />
          </a>
        </Box>
      </Container>
      <Grid
        sx={{
          gridGap: '0px',
          background: '#000',
          maxHeight: '100vh',
          overflow: 'hidden',
          gridTemplateColumns: '25vh 25vh 25vh 25vh',
          '@media screen and (orientation: portrait)': {
            gridTemplateColumns: [
              '1fr 1fr 1fr!important',
              '1fr 1fr 1fr 1fr!important'
            ],
            gridRow: 1,
            maxHeight: ['66vw']
          },
          '@media screen and (max-width: calc(100vh + 600px))': {
            gridTemplateColumns:
              'calc(100vh * 2/9) calc(100vh * 2/9) calc(100vh * 2/9)'
          }
        }}
      >
        {events.map((event, i) => (
          <Box
            sx={{
              position: 'relative',
              height: '25vh',
              '@media screen and (orientation: portrait)': {
                height: ['33vw', '25vw']
              }
            }}
            key={i}
          >
            <Box
              as="a"
              title={event.alt}
              href={event.hcbURL}
              target="_blank"
              sx={{
                zIndex: 999,
                position: 'absolute',
                width: '100%',
                height: '100%',
                backgroundImage: `linear-gradient(90deg, rgba(${
                  hexToRgb(event.colour).r
                },${hexToRgb(event.colour).g},${
                  hexToRgb(event.colour).b
                },0.5) 0%, rgba(${hexToRgb(event.colour).r},${
                  hexToRgb(event.colour).g
                },${hexToRgb(event.colour).b},0.5) 100%)`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                '&>.external': {
                  opacity: 0,
                  transition: 'opacity 0.3s'
                },
                ':hover': {
                  '&>.external': {
                    opacity: 1,
                    transition: 'opacity 0.2s'
                  }
                }
              }}
            >
              <Box
                sx={{ color: 'white', float: 'right', p: 1 }}
                className="external"
              >
                <Icon glyph="external" />
              </Box>
            </Box>
            <Image
              placeholder="blur"
              src={event.image}
              alt={event.alt}
              fill
              style={{ objectFit: 'cover' }}
              className="next-image"
              priority={i < 4}
              quality={75}
              sizes="(max-width: 768px) 33vw, 25vh"
            />
          </Box>
        ))}
      </Grid>
      <style>
        {`
          .a, .underline {
            -webkit-text-decoration-color: rgba(0,0,0,.2);
            text-decoration-color: rgba(0,0,0,.2);
          }

          a {
            text-decoration: underline;
            color: inherit;
          }
          
          .a:hover {
              text-decoration:none
          }
          
          .a:hover {
              cursor: pointer;
              --tw-bg-opacity: 1;
              background-color: rgba(252, 211, 77, var(--tw-bg-opacity));
              --tw-bg-opacity:0.2
          }
          .next-image{
            position: absolute;
            top: 0;
            z-index: 0;
            height: 100%;
            width: 100%;
          }
          `}
      </style>
    </Grid>
  )
}
