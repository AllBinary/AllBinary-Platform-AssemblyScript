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
// package org.allbinary.media.graphics.geography.pathfinding
// import org.allbinary.logic.NullUtil
// import org.allbinary.string.CommonSeps
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.SimpleGeographicMapCellPositionFactory
// import org.allbinary.string.CommonLabels

@global export class PathFindingNode extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.pathfinding.PathFindingNode";
    }
    parent: Object | null = null;
    geographicMapCellPosition: GeographicMapCellPosition | null = null;

    jfields_PathFindingNode(): void {
    this.parent = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    this.geographicMapCellPosition = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
    }
    

    jinit_PathFindingNode_2(parent: Object | null, geographicMapCellPosition: GeographicMapCellPosition | null): PathFindingNode {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_PathFindingNode();
        this.parent = parent;
        this.setGeographicMapCellPositionP(geographicMapCellPosition); if (JThrowable.pending !== null) return this;
        if (this.geographicMapCellPosition == SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION) {
            { JThrowable.raise(new JException().jinit_JException_1("No GeographicMapCellPosition")); return this; }
        } if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getParentP(): PathFindingNode | null {
        return changetype<PathFindingNode | null>(this.parent);
    }
    

    setGeographicMapCellPositionP(geographicMapCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        this.geographicMapCellPosition = geographicMapCellPosition;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(jnp(JObject.jclassOf(this)).getName()); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(jnp<CommonLabels | null>(CommonLabels.getInstance()).COLON_SEP); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" Path: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(JObject.jtoString(this.geographicMapCellPosition)); if (JThrowable.pending !== null) return null;
        let pathFindingNode: PathFindingNode | null = this.getParentP(); if (JThrowable.pending !== null) return null;
        while (pathFindingNode != null) {
            stringBuffer!.append(JObject.jtoString(pathFindingNode!.geographicMapCellPosition)); if (JThrowable.pending !== null) return null;
            stringBuffer!.append(jnp<CommonSeps | null>(CommonSeps.getInstance()).SPACE); if (JThrowable.pending !== null) return null;
            { const jt = pathFindingNode!.getParentP(); if (JThrowable.pending !== null) return null; pathFindingNode = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
}

