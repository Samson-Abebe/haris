
import { Flex, Image, VisuallyHidden } from '@chakra-ui/react'
import { Link } from '@saas-ui/react'
import * as React from 'react'
import siteConfig from '#data/config'

export interface LogoProps {
  href?: string
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void
}

export const Logo = ({ href = '/', onClick }: LogoProps) => {
  return (
    <Flex h="9" flexShrink="0" alignItems="center">
      <Link
        href={href}
        display="flex"
        alignItems="center"
        p="1"
        borderRadius="sm"
        onClick={onClick}
      >
        <Image
          src="/log.png"
          alt="Logo"
          
         
            w="100px"
            h="100%"
              objectFit="contain"

        />
        <VisuallyHidden>{siteConfig.seo?.title}</VisuallyHidden>
      </Link>
    </Flex>
  )
}
