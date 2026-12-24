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
// package org.allbinary.graphics
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListUtil

@global export class RelativeRelationship extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.RelativeRelationship";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RelativeRelationship.jclinitDone) return;
        const jsaved = JThrowable.take(); RelativeRelationship.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RelativeRelationship.jclinitDone = true;
        RelativeRelationship.jclinit_NULL_RELATIVE_RELATIONSHIP(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_RELATIVE_RELATIONSHIP: RelativeRelationship | null = null;
    static get NULL_RELATIVE_RELATIONSHIP(): RelativeRelationship | null {
        RelativeRelationship.jclinit();
        return RelativeRelationship.jv_NULL_RELATIVE_RELATIONSHIP;
    }
    static set NULL_RELATIVE_RELATIONSHIP(value: RelativeRelationship | null) {
        RelativeRelationship.jclinit();
        RelativeRelationship.jv_NULL_RELATIVE_RELATIONSHIP = value;
    }
    static jclinit_NULL_RELATIVE_RELATIONSHIP(): void {
        RelativeRelationship.jv_NULL_RELATIVE_RELATIONSHIP = new RelativeRelationship().jinit_RelativeRelationship_2(jnp<PointFactory | null>(PointFactory.getInstance()).ZERO_ZERO, jnp<BasicArrayListUtil | null>(BasicArrayListUtil.getInstance()).getImmutableInstance());
    }
    typesAllowedList: BasicArrayList | null = null;
    x: i32 = 0;
    y: i32 = 0;
    z: i32 = 0;

    jfields_RelativeRelationship(): void {
    
    
    
    
    }
    

    jinit_RelativeRelationship_2(point: GPoint | null, typesAllowedList: BasicArrayList | null): RelativeRelationship {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_RelativeRelationship();
        { const jt = point!.getX(); if (JThrowable.pending !== null) return this; this.x = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = point!.getY(); if (JThrowable.pending !== null) return this; this.y = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = point!.getZ(); if (JThrowable.pending !== null) return this; this.z = jt; }; if (JThrowable.pending !== null) return this;
        this.typesAllowedList = typesAllowedList;
        return this;
    }
    

    getX(): i32 {
        return this.x;
    }
    

    getY(): i32 {
        return this.y;
    }
    

    getZ(): i32 {
        return this.z;
    }
    

    getTypesAllowedList(): BasicArrayList | null {
        return this.typesAllowedList;
    }
    

    setTypesAllowedList(typesAllowedList: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        this.typesAllowedList = typesAllowedList;
    }
}

