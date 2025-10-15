import React, { useState } from 'react';
import useArray from '../hooks/useArray';
import './FishTank.css';

const FishTank = () => {
    const [fishes, fishActions] = useArray([]);
    const [newFish, setNewFish] = useState({
        name: '',
        species: 'Guppy',
        color: '#3498db',
        size: 'small',
        age: '0'
    });

    const fishSpecies = [
        { value: 'Guppy', emoji: '🐠', description: 'Pez colorido y activo' },
        { value: 'Goldfish', emoji: '🐡', description: 'Pez dorado clásico' },
        { value: 'Angelfish', emoji: '👼', description: 'Pez ángel elegante' },
        { value: 'Clownfish', emoji: '🤡', description: 'Pez payaso naranja' },
        { value: 'Betta', emoji: '🔥', description: 'Pez luchador siamés' },
        { value: 'Tetra', emoji: '💎', description: 'Pez cardumen brillante' },
        { value: 'Catfish', emoji: '🐱', description: 'Pez gato de fondo' },
        { value: 'Shark', emoji: '🦈', description: 'Tiburón pequeño' }
    ];

    const sizes = [
        { value: 'small', label: 'Pequeño (1-2 cm)', emoji: '🔹' },
        { value: 'medium', label: 'Mediano (3-5 cm)', emoji: '🔸' },
        { value: 'large', label: 'Grande (6-10 cm)', emoji: '🔺' }
    ];

    const handleAddFish = (e) => {
        e.preventDefault();
        if (newFish.name.trim()) {
            const selectedSpecies = fishSpecies.find(f => f.value === newFish.species);
            fishActions.add({
                ...newFish,
                emoji: selectedSpecies.emoji,
                description: selectedSpecies.description,
                addedDate: new Date().toLocaleDateString()
            });
            setNewFish({
                name: '',
                species: 'Guppy',
                color: '#3498db',
                size: 'small',
                age: '0'
            });
        }
    };

    const getSpeciesCount = () => {
        const count = {};
        fishes.forEach(fish => {
            count[fish.species] = (count[fish.species] || 0) + 1;
        });
        return count;
    };

    const getTotalFishSize = () => {
        return fishes.reduce((total, fish) => {
            const sizeValue = { small: 1, medium: 2, large: 3 }[fish.size];
            return total + sizeValue;
        }, 0);
    };

    const getAverageAge = () => {
        if (fishes.length === 0) return 0;
        const totalAge = fishes.reduce((sum, fish) => sum + parseInt(fish.age), 0);
        return (totalAge / fishes.length).toFixed(1);
    };

    return (
        <div className="fish-tank-app">
            {/* Header del Acuario */}
            <header className="aquarium-header">
                <div className="header-content">
                    <h1>🐠 Acuario Virtual</h1>
                    <p>Gestiona tu colección de peces</p>
                </div>
                
                <div className="aquarium-stats">
                    <div className="stat-item">
                        <span className="stat-number">{fishes.length}</span>
                        <span className="stat-label">Peces Totales</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">{Object.keys(getSpeciesCount()).length}</span>
                        <span className="stat-label">Especies</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">{getTotalFishSize()}</span>
                        <span className="stat-label">Tamaño Total</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">{getAverageAge()}</span>
                        <span className="stat-label">Edad Promedio</span>
                    </div>
                </div>
            </header>

            <div className="aquarium-content">
                {/* Panel de Control - Formulario */}
                <section className="control-panel">
                    <div className="panel-card">
                        <h3>➕ Agregar Nuevo Pez</h3>
                        <form onSubmit={handleAddFish}>
                            <div className="form-row">
                                <div className="input-group">
                                    <label>Nombre del Pez</label>
                                    <input
                                        type="text"
                                        value={newFish.name}
                                        onChange={(e) => setNewFish({...newFish, name: e.target.value})}
                                        placeholder="Ej: Nemo, Goldie..."
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="input-group">
                                    <label>Especie</label>
                                    <select
                                        value={newFish.species}
                                        onChange={(e) => setNewFish({...newFish, species: e.target.value})}
                                    >
                                        {fishSpecies.map(species => (
                                            <option key={species.value} value={species.value}>
                                                {species.emoji} {species.value} - {species.description}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="input-group">
                                    <label>Color Principal</label>
                                    <input
                                        type="color"
                                        value={newFish.color}
                                        onChange={(e) => setNewFish({...newFish, color: e.target.value})}
                                    />
                                </div>
                                
                                <div className="input-group">
                                    <label>Tamaño</label>
                                    <select
                                        value={newFish.size}
                                        onChange={(e) => setNewFish({...newFish, size: e.target.value})}
                                    >
                                        {sizes.map(size => (
                                            <option key={size.value} value={size.value}>
                                                {size.emoji} {size.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="input-group">
                                    <label>Edad (meses)</label>
                                    <input
                                        type="number"
                                        value={newFish.age}
                                        onChange={(e) => setNewFish({...newFish, age: e.target.value})}
                                        min="0"
                                        max="60"
                                    />
                                </div>
                            </div>

                            <button type="submit" className="add-fish-btn">
                                🐠 Agregar al Acuario
                            </button>
                        </form>
                    </div>
                </section>

                {/* Acuario Visual - Lista de Peces */}
                <section className="aquarium-display">
                    <div className="display-header">
                        <h2>Tu Acuario ({fishes.length} peces)</h2>
                        {fishes.length > 0 && (
                            <button 
                                onClick={fishActions.clear}
                                className="clear-tank-btn"
                            >
                                🗑️ Vaciar Acuario
                            </button>
                        )}
                    </div>

                    {fishes.length === 0 ? (
                        <div className="empty-aquarium">
                            <div className="empty-icon">🐠</div>
                            <h3>El acuario está vacío</h3>
                            <p>Agrega algunos peces para comenzar</p>
                            <div className="bubbles">
                                <div className="bubble"></div>
                                <div className="bubble"></div>
                                <div className="bubble"></div>
                            </div>
                        </div>
                    ) : (
                        <div className="fishes-grid">
                            {fishes.map((fish) => (
                                <div 
                                    key={fish.id} 
                                    className="fish-card"
                                    style={{ '--fish-color': fish.color }}
                                >
                                    <div className="fish-header">
                                        <span className="fish-emoji">{fish.emoji}</span>
                                        <span className="fish-species">{fish.species}</span>
                                        <button 
                                            onClick={() => fishActions.removeById(fish.id)}
                                            className="remove-fish-btn"
                                        >
                                            ❌
                                        </button>
                                    </div>
                                    
                                    <div className="fish-info">
                                        <h4 className="fish-name">{fish.name}</h4>
                                        <p className="fish-description">{fish.description}</p>
                                        
                                        <div className="fish-details">
                                            <div className="detail">
                                                <span className="label">Tamaño:</span>
                                                <span className="value">
                                                    {sizes.find(s => s.value === fish.size)?.emoji} 
                                                    {fish.size}
                                                </span>
                                            </div>
                                            <div className="detail">
                                                <span className="label">Edad:</span>
                                                <span className="value">{fish.age} meses</span>
                                            </div>
                                            <div className="detail">
                                                <span className="label">Agregado:</span>
                                                <span className="value">{fish.addedDate}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="fish-color-indicator">
                                        <div 
                                            className="color-swatch"
                                            style={{ backgroundColor: fish.color }}
                                        ></div>
                                        <span>Color</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* Estadísticas del Acuario */}
                {fishes.length > 0 && (
                    <section className="aquarium-stats-panel">
                        <h3>📊 Estadísticas del Acuario</h3>
                        <div className="stats-grid">
                            <div className="stat-card">
                                <h4>Distribución por Especie</h4>
                                <div className="species-distribution">
                                    {Object.entries(getSpeciesCount()).map(([species, count]) => {
                                        const speciesInfo = fishSpecies.find(f => f.value === species);
                                        return (
                                            <div key={species} className="species-item">
                                                <span className="species-name">
                                                    {speciesInfo?.emoji} {species}
                                                </span>
                                                <div className="species-bar">
                                                    <div 
                                                        className="species-fill"
                                                        style={{width: `${(count / fishes.length) * 100}%`}}
                                                    ></div>
                                                </div>
                                                <span className="species-count">{count}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="stat-card">
                                <h4>Distribución por Tamaño</h4>
                                <div className="size-distribution">
                                    {sizes.map(size => {
                                        const count = fishes.filter(fish => fish.size === size.value).length;
                                        return (
                                            <div key={size.value} className="size-item">
                                                <span className="size-label">
                                                    {size.emoji} {size.value}
                                                </span>
                                                <span className="size-count">{count} peces</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

export default FishTank;