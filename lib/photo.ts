const PHOTO_TIMEOUT = 10_000

export const badPhotoMessage =
  "That link doesn't open a photo. Right-click the photo, choose “Copy image address” and paste that."

/** Whether the address is really a photo, not a web page or a broken link. */
export function isPhoto(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    const photo = new Image()
    const timer = setTimeout(() => resolve(false), PHOTO_TIMEOUT)
    photo.onload = () => {
      clearTimeout(timer)
      resolve(true)
    }
    photo.onerror = () => {
      clearTimeout(timer)
      resolve(false)
    }
    photo.src = url
  })
}
