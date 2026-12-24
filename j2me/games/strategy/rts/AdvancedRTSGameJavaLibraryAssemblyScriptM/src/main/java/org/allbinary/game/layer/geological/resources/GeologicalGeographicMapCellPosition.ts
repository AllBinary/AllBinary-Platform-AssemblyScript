/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2006 AllBinary 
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
// package org.allbinary.game.layer.geological.resources
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition

@global export class GeologicalGeographicMapCellPosition extends GeographicMapCellPosition {

    jclassName(): string {
        return "org.allbinary.game.layer.geological.resources.GeologicalGeographicMapCellPosition";
    }
    geologicalResource: GeologicalResource | null = null;

    jfields_GeologicalGeographicMapCellPosition(): void {
    
    }
    

    jinit_GeologicalGeographicMapCellPosition_7(column: i32, row: i32, columns: i32, rows: i32, width: i32, height: i32, geologicalResource: GeologicalResource | null): GeologicalGeographicMapCellPosition {
        if (JThrowable.pending !== null) return this;
        super.jinit_GeographicMapCellPosition_6(column, row, columns, rows, width, height);
        this.jfields_GeologicalGeographicMapCellPosition();
        this.geologicalResource = geologicalResource;
        return this;
    }
    

    getGeologicalResource(): GeologicalResource | null {
        return this.geologicalResource;
    }
}

