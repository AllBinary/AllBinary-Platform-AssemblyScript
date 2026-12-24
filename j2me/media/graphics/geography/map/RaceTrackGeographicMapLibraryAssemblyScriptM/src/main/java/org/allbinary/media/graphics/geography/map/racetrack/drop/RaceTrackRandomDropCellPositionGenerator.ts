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
// package org.allbinary.media.graphics.geography.map.racetrack.drop
// import org.allbinary.game.layer.pickup.PickedUpLayerInterfaceFactoryInterface
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.game.layer.drop.DropLayerFactory
// import org.allbinary.game.layer.pickup.PickupLayerCircularStaticPool
// import org.allbinary.game.layer.pickup.RaceTrackPickupLayer
// import org.allbinary.game.rand.MyRandomFactory
// import org.allbinary.graphics.GPoint
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition

@global export class RaceTrackRandomDropCellPositionGenerator extends RaceTrackDropCellPositionGenerator {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.drop.RaceTrackRandomDropCellPositionGenerator";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RaceTrackRandomDropCellPositionGenerator.jclinitDone) return;
        const jsaved = JThrowable.take(); RaceTrackRandomDropCellPositionGenerator.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RaceTrackRandomDropCellPositionGenerator.jclinitDone = true;
        RaceTrackRandomDropCellPositionGenerator.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: RaceTrackRandomDropCellPositionGenerator | null = null;
    static get SINGLETON(): RaceTrackRandomDropCellPositionGenerator | null {
        RaceTrackRandomDropCellPositionGenerator.jclinit();
        return RaceTrackRandomDropCellPositionGenerator.jv_SINGLETON;
    }
    static set SINGLETON(value: RaceTrackRandomDropCellPositionGenerator | null) {
        RaceTrackRandomDropCellPositionGenerator.jclinit();
        RaceTrackRandomDropCellPositionGenerator.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        RaceTrackRandomDropCellPositionGenerator.jv_SINGLETON = new RaceTrackRandomDropCellPositionGenerator().jinit_RaceTrackRandomDropCellPositionGenerator_0();
    }
    myRandomFactory: MyRandomFactory | null = null;
    cellsPerRowOrColumn: i32 = 0;
    totalCells: i32 = 0;
    rowArray: StaticArray<i32> | null = null;
    columnArray: StaticArray<i32> | null = null;
    cellWidth: i32 = 0;
    cellHeight: i32 = 0;

    jfields_RaceTrackRandomDropCellPositionGenerator(): void {
    this.myRandomFactory = MyRandomFactory.getInstance();
    this.cellsPerRowOrColumn = 3;
    this.totalCells = this.cellsPerRowOrColumn * this.cellsPerRowOrColumn;
    this.rowArray = StaticArray.fromArray<i32>([0, 1, 2, 0, 1, 2, 0, 1, 2]);
    this.columnArray = StaticArray.fromArray<i32>([0, 0, 0, 1, 1, 1, 2, 2, 2]);
    this.cellWidth = 0;
    this.cellHeight = 0;
    }
    

    static getInstance(): RaceTrackRandomDropCellPositionGenerator | null {
        return RaceTrackRandomDropCellPositionGenerator.SINGLETON;
    }
    

    jinit_RaceTrackRandomDropCellPositionGenerator_0(): RaceTrackRandomDropCellPositionGenerator {
        if (JThrowable.pending !== null) return this;
        super.jinit_RaceTrackDropCellPositionGenerator_0();
        this.jfields_RaceTrackRandomDropCellPositionGenerator();
        return this;
    }
    

    update(allBinaryGameLayerManager: AllBinaryGameLayerManager | null, geographicMapInterface: BasicGeographicMap | null): void {
        if (JThrowable.pending !== null) return;
        super.update(allBinaryGameLayerManager, geographicMapInterface); if (JThrowable.pending !== null) return;
        let tiledLayer: AllBinaryTiledLayer | null = geographicMapInterface!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return;
        { const jt = jidiv(<i32>(tiledLayer!.getCellWidth()), <i32>(this.cellsPerRowOrColumn)); if (JThrowable.pending !== null) return; this.cellWidth = jt; }; if (JThrowable.pending !== null) return;
        { const jt = jidiv(<i32>(tiledLayer!.getCellHeight()), <i32>(this.cellsPerRowOrColumn)); if (JThrowable.pending !== null) return; this.cellHeight = jt; }; if (JThrowable.pending !== null) return;
    }
    

    drop(allBinaryLayerManager: AllBinaryLayerManager | null, index: i32): void {
        if (JThrowable.pending !== null) return;
        let geographicMapCellPosition: GeographicMapCellPosition | null = changetype<GeographicMapCellPosition | null>(this.list!.get(index)); if (JThrowable.pending !== null) return;
        let point: GPoint | null = geographicMapCellPosition!.getPoint(); if (JThrowable.pending !== null) return;
        let randomCell: i32 = this.myRandomFactory!.getAbsoluteNextInt(this.totalCells); if (JThrowable.pending !== null) return;
        let row: i32 = JArrays.get(this.rowArray, randomCell); if (JThrowable.pending !== null) return;
        let column: i32 = JArrays.get(this.columnArray, randomCell); if (JThrowable.pending !== null) return;
        let x: i32 = point!.getX() + (row * this.cellWidth); if (JThrowable.pending !== null) return;
        let y: i32 = point!.getY() + (column * this.cellHeight); if (JThrowable.pending !== null) return;
        let pickedUpLayerInterfaceFactory: PickedUpLayerInterfaceFactoryInterface | null = jnp<DropLayerFactory | null>(DropLayerFactory.getInstance()).getRandomInstance(); if (JThrowable.pending !== null) return;
        let tiledLayer: AllBinaryTiledLayer | null = this.raceTrackGeographicMap!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return;
        let pickupLayer: RaceTrackPickupLayer | null = changetype<RaceTrackPickupLayer | null>(jnp<PickupLayerCircularStaticPool | null>(PickupLayerCircularStaticPool.getInstance()).getInstanceXYZ(pickedUpLayerInterfaceFactory, x, y, tiledLayer!.getZP() + 3)); if (JThrowable.pending !== null) return;
        pickupLayer!.setTiledLayer(tiledLayer); if (JThrowable.pending !== null) return;
        allBinaryLayerManager!.append(pickupLayer); if (JThrowable.pending !== null) return;
    }
}

