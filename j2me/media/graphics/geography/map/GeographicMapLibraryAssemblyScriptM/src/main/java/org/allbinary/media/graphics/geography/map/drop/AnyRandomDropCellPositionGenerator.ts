/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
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
// package org.allbinary.media.graphics.geography.map.drop
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.game.rand.MyRandomFactory
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.logic.NullUtil
// import org.allbinary.media.graphics.geography.map.BasicGeographicMapCellPositionFactory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap

@global export class AnyRandomDropCellPositionGenerator extends BaseDropCellPositionGenerator {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.drop.AnyRandomDropCellPositionGenerator";
    }
    list: BasicArrayList | null = null;
    geographicMapInterface: Object | null = null;

    jfields_AnyRandomDropCellPositionGenerator(): void {
    this.list = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.geographicMapInterface = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }

    jinit_AnyRandomDropCellPositionGenerator_0(): AnyRandomDropCellPositionGenerator {
        super.jinit_BaseDropCellPositionGenerator_0();
        this.jfields_AnyRandomDropCellPositionGenerator();
        return this;
    }
    

    update(allBinaryGameLayerManager: AllBinaryGameLayerManager | null, geographicMapInterface: BasicGeographicMap | null): void {
        if (JThrowable.pending !== null) return;
        this.geographicMapInterface = geographicMapInterface;
        let basicGeographicMapCellPositionFactory: BasicGeographicMapCellPositionFactory | null = geographicMapInterface!.getGeographicMapCellPositionFactory(); if (JThrowable.pending !== null) return;
        let randomFactory: MyRandomFactory | null = MyRandomFactory.getInstance(); if (JThrowable.pending !== null) return;
        let tiledLayer: AllBinaryTiledLayer | null = geographicMapInterface!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return;
        let total: i32 = tiledLayer!.getColumns() * tiledLayer!.getRows(); if (JThrowable.pending !== null) return;
        let randomColumn: i32 = 0;
        let randomRow: i32 = 0;
        let geographicMapCellPosition: GeographicMapCellPosition | null = null;
        for (let index: i32 = total; --index >= 0; ) {
            { const jt = randomFactory!.getAbsoluteNextInt(tiledLayer!.getColumns()); if (JThrowable.pending !== null) return; randomColumn = jt; }; if (JThrowable.pending !== null) return;
            { const jt = randomFactory!.getAbsoluteNextInt(tiledLayer!.getRows()); if (JThrowable.pending !== null) return; randomRow = jt; }; if (JThrowable.pending !== null) return;
            { const jt = basicGeographicMapCellPositionFactory!.getAt(randomColumn, randomRow); if (JThrowable.pending !== null) return; geographicMapCellPosition = jt; }; if (JThrowable.pending !== null) return;
            if (this.isDropAllowedAt(geographicMapCellPosition)) { if (JThrowable.pending !== null) return;
                this.list!.add(geographicMapCellPosition); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    processTick(allBinaryLayerManager: AllBinaryLayerManager | null): void {
    }
}

