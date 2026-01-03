<?php
// db_connect.php
$servername = "localhost";
$username = "root";      // Default for XAMPP/WAMP
$password = "";          // Default is often empty
$dbname = "PickleKingdom";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>