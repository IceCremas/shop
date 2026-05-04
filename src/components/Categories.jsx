import React from 'react'

export default function Categories({ chooseCategory }) {
    const categories = [
        { key: 'all', name: 'все' },
        { key: 'chairs', name: 'стулья' },
        { key: 'sofas', name: 'диваны' },
        { key: 'tables', name: 'столы' },
        { key: 'cabinets', name: 'шкафы' }
    ]

    return (
        <div className='categories'>
            {categories.map(el => (
                <div key={el.key} onClick={() => chooseCategory(el.key)}>{el.name}</div>
            ))}
        </div>
    )
}