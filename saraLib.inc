<?php

/* Simple pretty print of PHP objects within html stream */
function pprint_r($arg){
  echo "<pre>";
  print_r($arg);
  echo "</pre>";
}

function cleanup($str) {
  return trim(trim($str),'"');
}

function nowhite($str) {
  return str_replace(" ","",$str);
}

function createthumb($filename,$name,$max_size){
  $src_img=imagecreatefromjpeg($name);
  $old_x=imageSX($src_img);
  $old_y=imageSY($src_img);
  if ($old_x > $old_y) {
    $thumb_w=$max_size;
    $thumb_h=$old_y*($max_size/$old_x);
  }
  if ($old_x < $old_y) {
    $thumb_w=$old_x*($max_size/$old_y);
    $thumb_h=$max_size;
  }
  if ($old_x == $old_y) {
    $thumb_w=$max_size;
    $thumb_h=$max_size;
  }
  $dst_img=ImageCreateTrueColor($thumb_w,$thumb_h);
  imagecopyresampled($dst_img,$src_img,0,0,0,0,$thumb_w,$thumb_h,$old_x,$old_y);
  $status = imagejpeg($dst_img,$filename); 
  imagedestroy($dst_img); 
  imagedestroy($src_img); 
}

function parseDesc($desc, $key) {
  foreach($desc as $line) {
    $pos = strpos($line,$key);
    if (!($pos === FALSE)){
      $val=substr($line,$pos+strlen($key));
      return $val;
    }
  }
  return FALSE;
}

function genHead($section) {
  echo "<!DOCTYPE html PUBLIC \"-//W3C//DTD HTML 4.01 Transitional//EN\">";
  echo "<html>";
  echo "<head>";
  echo "<meta content=\"text/html; charset=ISO-8859-1\" http-equiv=\"content-type\">";
  echo "<title>Sara Mayeno - Artist ($section) </title>";
  echo "</head>";
}

function genTail() {
  echo "</html>";
}

function genTop() {
  echo "<table style=\"text-align: left; height: 642px; width: 953px;\" border=\"0\" cellpadding=\"2\" cellspacing=\"2\">";
  echo "<tbody>";
  echo "<tr>";
  echo "<td style=\"vertical-align: top; height: 137px; width: 200px; background-color: rgb(240, 250, 250);\"> <br>  </td>";
  echo "<td colspan=\"6\" rowspan=\"1\" style=\"vertical-align: top; height: 137px; width: 753px\"> <img alt=\"Sara Mayeno\" src=\"sara4.jpg\" style=\"width: 753px; height: 137px;\"> </td>";
  echo "</tr>";
}

function genNav ($section) {
  echo "<tr style=\"height: 15px; text-align: center; vertical-align: bottom; font-family: arial;\">";
  echo "<td style=\"width: 200px; background-color: rgb(204, 255, 255);\"> </td>";
  echo "<td style=\"background-color: rgb(200, 255, 250);\">";
  echo "<a ";
  if ($section == "Home") echo "style=\"font-weight: bold; font-style: italic\"";
  echo "href=\"home.php\">Home</a>";
  echo "</td>";
  echo "<td style=\"background-color: rgb(195, 255, 245);\">";
  echo "<a ";
  if ($section == "Bio") echo "style=\"font-weight: bold; font-style: italic\"";
  echo " href=\"bio.php\">Bio</a>";
  echo "</td>";
  echo "<td style=\"background-color: rgb(190, 255, 240);\">";
  echo "<a ";
  if ($section == "paintings") echo "style=\"font-weight: bold; font-style: italic\"";
  echo "href=\"items.php?type=paintings\">Paintings</a>";
  echo "</td>";
  echo "<td style=\"background-color: rgb(185, 255, 235);\">";
  echo "<a ";
  if ($section == "quilts") echo "style=\"font-weight: bold; font-style: italic\"";
  echo "href=\"items.php?type=quilts\">Quilts</a>";
  echo "</td>";
  echo "<td style=\"background-color: rgb(180, 255, 230);\">";
  echo "<a ";
  if ($section == "Events") echo "style=\"font-weight: bold; font-style: italic\"";
  echo "href=\"events.php\">Events</a>";
  echo "</td>";
  echo "<td style=\"background-color: rgb(175, 255, 225);\">";
  echo "<a ";
  if ($section == "Contact") echo "style=\"font-weight: bold; font-style: italic\"";
  echo "href=\"contact.php\">Contact</a>";
  echo "</td>";
  echo "</tr>";
}

function genBot() {
  echo "<tr>";
  echo "<td colspan=\"2\" rowspan=\"1\" style=\"vertical-align: top; height: 20px\">";
  echo "&copy; ";
  echo "<span style=\"font-family: arial;\">2004-2009 Sara Mayeno</span>";
  echo "</td>";
  echo "</tr>";
  echo "</tbody>";
  echo "</table>";
}

?>