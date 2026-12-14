import type { ImgHTMLAttributes } from 'react'
import type { ExpandedAsset } from '../data/expanded-assets'

interface AssetImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> {
  asset: ExpandedAsset
  alt: string
}

export function AssetImage({ asset, alt, ...props }: AssetImageProps) {
  const [width, height] = asset.dimensions.split(' × ').map(Number)
  return (
    <img
      src={asset.path}
      alt={alt}
      width={width || undefined}
      height={height || undefined}
      loading="lazy"
      decoding="async"
      {...props}
    />
  )
}
