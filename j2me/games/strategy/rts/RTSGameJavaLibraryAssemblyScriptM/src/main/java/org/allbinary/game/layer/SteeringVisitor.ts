/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2003 AllBinary 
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
// package org.allbinary.game.layer
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.logic.util.visitor.Visitor

@global export class SteeringVisitor extends Visitor {

    jclassName(): string {
        return "org.allbinary.game.layer.SteeringVisitor";
    }
    list: BasicArrayList | null = null;

    jfields_SteeringVisitor(): void {
    this.list = new BasicArrayListD().jinit_BasicArrayListD_0();
    }

    jinit_SteeringVisitor_0(): SteeringVisitor {
        super.jinit_Visitor_0();
        this.jfields_SteeringVisitor();
        return this;
    }
    

    getList(): BasicArrayList | null {
        return this.list;
    }
}

