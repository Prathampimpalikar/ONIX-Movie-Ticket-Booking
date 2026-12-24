import React from 'react'

const Title = ({ text1, text2 }) => {
    return (
        <h1 className='font-semibold text-2xl text-gray-900 dark:text-white'>
            {text1}{' '}
            <span className='underline decoration-primary decoration-2 underline-offset-4 text-primary'>
                {text2}
            </span>
        </h1>
    )
}

export default Title
