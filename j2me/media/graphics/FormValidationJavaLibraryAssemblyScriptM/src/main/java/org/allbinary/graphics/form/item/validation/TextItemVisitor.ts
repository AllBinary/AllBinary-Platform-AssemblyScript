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
// package org.allbinary.graphics.form.item.validation
// import org.allbinary.logic.java.bool.BooleanFactory
// import org.allbinary.logic.util.visitor.Visitor

@global export class TextItemVisitor extends Visitor {

    jclassName(): string {
        return "org.allbinary.graphics.form.item.validation.TextItemVisitor";
    }
    

    jinit_TextItemVisitor_0(): TextItemVisitor {
        if (JThrowable.pending !== null) return this;
        super.jinit_Visitor_0();
        return this;
    }
    

    visit_1_Object(anyType: Object | null): Object | null {
        if (JThrowable.pending !== null) return null;
        let value: string | null = changetype<string | null>(anyType);
        if (JString.length0(value) < 2) { if (JThrowable.pending !== null) return null;
            return jnp<BooleanFactory | null>(BooleanFactory.getInstance()).TRUE;
        } else { if (JThrowable.pending !== null) return null;
            return jnp<BooleanFactory | null>(BooleanFactory.getInstance()).FALSE;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
}

