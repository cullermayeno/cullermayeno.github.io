<?php require 'saraLib.inc'; ?>
<?php genHead("Home"); ?>
<body>
<?php {
  genTop(); 
  genNav("Home");
} ?>

    <tr>
      <td  style="vertical-align: middle; width: 200px; height: 40px; background-color: rgb(250, 100, 150);">
      <br>
      </td>

      <td colspan="6" rowspan="3"
         style="vertical-align: middle; text-align: center; 
                width: 753px; height: 400px;
                background-color: rgb(128, 127, 254);">
       <span>
          <img style="width: 750px" alt="Welcome" src="images/welcome.jpg"> 
	<p>
	<Large> to Sara's Art Site </Large>
       </span>
      </td>
    </tr>

    <tr>
      <td
        style="vertical-align: middle; width: 200px; height: 40px; background-color: rgb(200, 205, 250);">
      </td>
    </tr>
    <tr>
      <td  style="width: 200px; height: 400px
       vertical-align: middle; background-color: rgb(255, 230, 255);">
      </td>
    </tr>

<?php genBot(); ?>
</body>
<?php genTail(); ?>


