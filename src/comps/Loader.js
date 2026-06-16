import { RotatingLines } from 'react-loader-spinner'

export const Loader = () => {
  return (
    <RotatingLines
      visible={true}
      height="80"
      width="80"
      color="#3f51b5"
      strokeColor="#3f51b5"
      strokeWidth="5"
      animationDuration="0.75"
      ariaLabel="rotating-lines-loading"
    />
  )
}