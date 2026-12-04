#! /usr/bin/env python
#
# Transform quilt template into web page
import string
import os
import glob
from PIL import Image

def genQuiltPages():
    top     = open("top-html.txt",'r').read()
    bottom  = open("bottom-html.txt",'r').read()
    gallery = open("quilt.html", 'w')
    gallery.write(top)

    quiltDirs = glob.glob('20*-*')
    genDirs = []
    for dir in quiltDirs:
        descfile = dir + '/desc.txt'
        if glob.glob(descfile):
            genDirs.append(dir)
            
    template = "quilt-year-num.html"
    p = len(genDirs)-1
    print(genDirs)
    for i in range(len(genDirs)):
        # Build page for particular item
        pfile = 'quilt-' + genDirs[p] + '.html'
        ofile = 'quilt-' + genDirs[i] + '.html'
        n = i+1
        if (n >= len(genDirs)):
            n = 0
        nfile = 'quilt-' + genDirs[n] + '.html'
        print "Generating " + ofile
        g = makeQuiltPage(template,pfile,nfile,genDirs[i],ofile)
        gallery.write(g)
        p = i


# Copy over the top portion of gallery page
    print "Generating quilt.html"
    gallery.write(bottom)
    gallery.close()
                

def makeQuiltPage(template,prev,next,sub,output):
    src = open(template,'r')
    dst = open(output,'w')
    des = open(sub+"/desc.txt",'r')
    tmpl = src.read()
    desc = des.read()
    name  = getVal(desc,'name:')
    sfile = sub + "/" + getVal(desc,'source:')
    res = tmpl.replace("*NAME*", name)
    res = res.replace("*SOURCE*", sfile)
    res = res.replace("*ID*",     getVal(desc, 'id:'))
    res = res.replace("*DESC*",   getVal(desc, 'describe:'))
    res = res.replace("*FORMAT*", getVal(desc, 'format:'))
    res = res.replace("*PREV*",   prev)
    res = res.replace("*NEXT*",   next)
    dst.write(res)

    x = string.split(sfile, ".")
    thumb = x[0] + "-thumb." + x[1]
    print "Create thumbnail - %s" % thumb
    im = Image.open(sfile)
    im.thumbnail([100, 100])
    im.save(thumb)
    
    g = '<a href="' + output + '">\n' + '<img alt="' + name + '" src="' + thumb + '"> \n <p> \n ' + name + '</a> <p>'
    return g



def getVal(s, key):
    start=s.find(key)
    if (s < 0):
        print "Error cannot find key"
    rest = s[start+len(key):].lstrip()
    if rest[0] == '"':
        end = rest[1:].find('"')
        return rest[1:end+1]
    else:
        return rest.split("\n")[0]

genQuiltPages()
