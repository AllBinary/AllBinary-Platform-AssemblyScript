/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
 *  
 * By agreeing to this license you and any business entity you represent are 
 * legally bound to the AllBinary Open License Version 1 legal agreement. 
 *  
 * You may obtain the AllBinary Open License Version 1 legal agreement from 
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository. 
 *  
 * Created By: Travis Berthelot 
 *   
 */
// Generated Code Do Not Modify
// package org.allbinary.game.behavior.topview
// import org.allbinary.media.graphics.geography.map.MultiGeographicMapBehavior
// import org.allbinary.direction.Direction
// import org.allbinary.direction.DirectionFactory
// import org.allbinary.game.terrain.BasicTerrainInfo
// import org.allbinary.game.terrain.TerrainEvent
// import org.allbinary.game.terrain.TerrainEventCircularStaticPool
// import org.allbinary.game.terrain.TerrainEventHandler
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.math.AngleFactory
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.BasicGeographicMapCellPositionFactory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCellType
// import org.allbinary.media.graphics.geography.map.SimpleGeographicMapCellPositionFactory

@global export class NonPlayerTopViewCharacterBehavior extends TopViewCharacterBehavior {

    jclassName(): string {
        return "org.allbinary.game.behavior.topview.NonPlayerTopViewCharacterBehavior";
    }
    geographicMapBehavior: MultiGeographicMapBehavior | null = null;
    CLIFF: BasicTerrainInfo | null = null;

    jfields_NonPlayerTopViewCharacterBehavior(): void {
    this.geographicMapBehavior = new MultiGeographicMapBehavior().jinit_MultiGeographicMapBehavior_0();
    this.CLIFF = new BasicTerrainInfo().jinit_BasicTerrainInfo_1(jnp<AngleFactory | null>(AngleFactory.getInstance()).DOWN);
    }

    jinit_NonPlayerTopViewCharacterBehavior_0(): NonPlayerTopViewCharacterBehavior {
        super.jinit_TopViewCharacterBehavior_0();
        this.jfields_NonPlayerTopViewCharacterBehavior();
        return this;
    }
    

    terrainEvent_7(layer: AllBinaryLayer | null, direction: Direction | null, x: i32, y: i32, geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null, geographicMapCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        let maxColumns: i32 = jnp(jnp(JArrays.get(geographicMapInterfaceArray, 0)).getAllBinaryTiledLayer()).getColumns(); if (JThrowable.pending !== null) return;
        if (geographicMapCellPosition!.getColumn() > 0 && geographicMapCellPosition!.getColumn() < maxColumns) { if (JThrowable.pending !== null) return;
            let nextTerrainGeographicMapCellPosition: GeographicMapCellPosition | null = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
            let geographicMapCellPositionFactory: BasicGeographicMapCellPositionFactory | null = jnp(JArrays.get(geographicMapInterfaceArray, 0)).getGeographicMapCellPositionFactory(); if (JThrowable.pending !== null) return;
            if (direction == jnp<DirectionFactory | null>(DirectionFactory.getInstance()).LEFT) { if (JThrowable.pending !== null) return;
                { const jt = geographicMapCellPositionFactory!.getAt(geographicMapCellPosition!.getColumn() - 1, geographicMapCellPosition!.getRow()); if (JThrowable.pending !== null) return; nextTerrainGeographicMapCellPosition = jt; }; if (JThrowable.pending !== null) return;
            } else { if (JThrowable.pending !== null) return; if (direction == jnp<DirectionFactory | null>(DirectionFactory.getInstance()).RIGHT) { if (JThrowable.pending !== null) return;
                { const jt = geographicMapCellPositionFactory!.getAt(geographicMapCellPosition!.getColumn() + 1, geographicMapCellPosition!.getRow()); if (JThrowable.pending !== null) return; nextTerrainGeographicMapCellPosition = jt; }; if (JThrowable.pending !== null) return;
            } } if (JThrowable.pending !== null) return;
            this.geographicMapBehavior!.getCellTypeAt(geographicMapInterfaceArray, geographicMapCellTypeArray, nextTerrainGeographicMapCellPosition); if (JThrowable.pending !== null) return;
            let hasSolidBlock: bool = this.hasSolidBlock(geographicMapInterfaceArray, geographicMapCellTypeArray); if (JThrowable.pending !== null) return;
            if (!hasSolidBlock) {
                let terrainEvent: TerrainEvent | null = jnp<TerrainEventCircularStaticPool | null>(TerrainEventCircularStaticPool.getInstance()).getNext(this.CLIFF); if (JThrowable.pending !== null) return;
                jnp<TerrainEventHandler | null>(TerrainEventHandler.getInstance1(layer)).fireEvent(terrainEvent); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    terrainMove(layer: AllBinaryLayer | null, geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        layer!.moveDXY(x, y); if (JThrowable.pending !== null) return;
    }
}

