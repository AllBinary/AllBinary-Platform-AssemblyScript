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
// package org.allbinary.media.graphics.geography.map
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.string.CommonSeps

@global export class BasicGeographicMapCellPositionFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.BasicGeographicMapCellPositionFactory";
    }
    logUtil: LogUtil | null = null;
    geographicMapCellPositionArray: StaticArray<StaticArray<GeographicMapCellPosition | null> | null> | null = null;
    geographicMapInterface: BasicGeographicMap | null = null;
    geographicMapCellPositionFactoryInterface: GeographicMapCellPositionFactoryInterface | null = null;
    columns: i32 = 0;
    rows: i32 = 0;
    tiledLayer: AllBinaryTiledLayer | null = null;

    jfields_BasicGeographicMapCellPositionFactory(): void {
    this.logUtil = LogUtil.getInstance();
    
    
    
    
    
    
    }
    

    jinit_BasicGeographicMapCellPositionFactory_1(geographicMapInterface: BasicGeographicMap | null): BasicGeographicMapCellPositionFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_BasicGeographicMapCellPositionFactory();
        this.geographicMapInterface = geographicMapInterface;
        { const jt = this.geographicMapInterface!.getGeographicMapCellPositionFactoryInterface(); if (JThrowable.pending !== null) return this; this.geographicMapCellPositionFactoryInterface = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = this.geographicMapInterface!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return this; this.tiledLayer = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = this.tiledLayer!.getColumns(); if (JThrowable.pending !== null) return this; this.columns = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = this.tiledLayer!.getRows(); if (JThrowable.pending !== null) return this; this.rows = jt; }; if (JThrowable.pending !== null) return this;
        this.geographicMapCellPositionArray = JArrays.new2<GeographicMapCellPosition | null>(this.rows, this.columns);
        this.init(); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    init(): void {
        if (JThrowable.pending !== null) return;
        let tiledLayer: AllBinaryTiledLayer | null = this.tiledLayer;
        let columns: i32 = this.getColumns(); if (JThrowable.pending !== null) return;
        let rows: i32 = this.getRows(); if (JThrowable.pending !== null) return;
        let width: i32 = tiledLayer!.getCellWidth(); if (JThrowable.pending !== null) return;
        let height: i32 = tiledLayer!.getCellHeight(); if (JThrowable.pending !== null) return;
        for (let column: i32 = 0; column < columns; column++) {
            for (let row: i32 = 0; row < rows; row++) {
                this.createInstance(column, row, width, height); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    visit(geographicMapCelPositionFactoryInitVisitorInterface: GeographicMapCellPositionFactoryInitVisitorInterface | null): void {
        if (JThrowable.pending !== null) return;
        let tiledLayer: AllBinaryTiledLayer | null = this.tiledLayer;
        let columns: i32 = this.getColumns(); if (JThrowable.pending !== null) return;
        let rows: i32 = this.getRows(); if (JThrowable.pending !== null) return;
        do {
            let cellPosition: GeographicMapCellPosition | null = null;
            for (let column: i32 = 0; column < columns; column++) {
                for (let row: i32 = 0; row < rows; row++) {
                    { const jt = this.getAt(column, row); if (JThrowable.pending !== null) break; cellPosition = jt; }; if (JThrowable.pending !== null) break;
                    jnn(geographicMapCelPositionFactoryInitVisitorInterface).visit(tiledLayer, cellPosition); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonSeps: CommonSeps | null = CommonSeps.getInstance(); if (JThrowable.pending !== null) return;
            this.logUtil!.put(JObject.jtoString(jnp(jnp(jnp(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(commonSeps!.BRACKET_OPEN)).appendint(rows)).append(commonSeps!.BRACKET_CLOSE)).append(commonSeps!.BRACKET_OPEN)).appendint(columns)).append(commonSeps!.BRACKET_CLOSE)), this, "visit", e); if (JThrowable.pending !== null) return;
            { JThrowable.raise(e); return; }
        } if (JThrowable.pending !== null) return;
    }
    

    getAt(i_column: i32, i_row: i32): GeographicMapCellPosition | null {
        return JArrays.get(JArrays.get(this.geographicMapCellPositionArray, i_row), i_column);
    }
    

    getInstance1(anotherMapGeographicMapCellPosition: GeographicMapCellPosition | null): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        return this.getAt(anotherMapGeographicMapCellPosition!.getColumn(), anotherMapGeographicMapCellPosition!.getRow());
    }
    

    createInstance(i_column: i32, i_row: i32, width: i32, height: i32): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        let cellPositionCanBeNull: Object | null = JArrays.get(JArrays.get(this.geographicMapCellPositionArray, i_row), i_column); if (JThrowable.pending !== null) return null;
        if (cellPositionCanBeNull == null) {
            { const jt = this.geographicMapCellPositionFactoryInterface!.getInstance7(this.geographicMapInterface, i_column, i_row, this.columns, this.rows, width, height); if (JThrowable.pending !== null) return null; cellPositionCanBeNull = jt; }; if (JThrowable.pending !== null) return null;
            JArrays.put(JArrays.get(this.geographicMapCellPositionArray, i_row), i_column, changetype<GeographicMapCellPosition | null>(cellPositionCanBeNull)); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<GeographicMapCellPosition | null>(cellPositionCanBeNull);
    }
    

    getColumns(): i32 {
        return this.columns;
    }
    

    getRows(): i32 {
        return this.rows;
    }
}

